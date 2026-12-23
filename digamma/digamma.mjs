// ϝ: a minimal interpreter. Everything that isn't a primitive below is defined in ϝ itself.

// ---- data: numbers, strings, booleans, symbols, pairs, null, environments, combiners ----
class Pair { constructor(a, d) { this.a = a; this.d = d; Object.freeze(this) } }
class Op {                                             // operative: raw operands, environment, continuation
  constructor(run, prepare, again) { this.run = run; this.prepare = prepare; this.again = again }
}                                                      // prepare: operands -> code; again: () => a compiled copy
class Code { constructor(run) { this.run = run } }     // a compiled expression
class App { constructor(of) { this.of = of } }         // applicative: evaluates operands, then acts as `of`
const cons = (a, d) => new Pair(a, d)
const list = (...xs) => xs.reduceRight((d, a) => cons(a, d), null)
const fail = (why, x) => { throw Error(x === undefined ? why : `${why}: ${show(x)}`) }

// ---- evaluator: continuation-passing; every step returns a thunk to the trampoline ----
const ev = (x, e, k) => () =>
  typeof x === 'symbol' ? (x in e ? k(e[x]) : fail('unbound', x))
  : x instanceof Pair ? ev(x.a, e, f => combine(f, x.d, e, k))
  : x instanceof Code ? x.run(e, k)
  : k(x)
const combine = (f, xs, e, k) =>
  f instanceof Op ? f.run(xs, e, k)
  : f instanceof App ? evList(xs, e, vs => combine(f.of, vs, e, k))
  : fail('not a combiner', f)
const evList = (xs, e, k) =>
  xs === null ? k(null) : ev(xs.a, e, a => evList(xs.d, e, d => () => k(cons(a, d))))
const evBody = (xs, e, k) =>
  xs === null ? k(undefined) : xs.d === null ? ev(xs.a, e, k) : ev(xs.a, e, _ => evBody(xs.d, e, k))

const child = e => Object.create(e)                    // an environment is a prototype chain
const ignore = Symbol.for('_')
const bind = (p, v, e) =>                              // match a tree of names against a value
  p === ignore ? e
  : typeof p === 'symbol' ? (e[p] = v, e)
  : p === null ? (v === null ? e : fail('too many operands', v))
  : !(p instanceof Pair) ? fail('bad parameter', p)
  : v instanceof Pair ? bind(p.d, v.d, bind(p.a, v.a, e))
  : fail('missing operand', p)

// ---- compiler: an expression becomes code, (environment, continuation) => step, prepared only once ----
// Pairs never change, so neither does what they compile to. What a call means depends on its operator:
// each call keeps the code for the operative it last saw, and prepares it again if that changes.
const compile = x =>
  typeof x === 'symbol' ? (e, k) => x in e ? k(e[x]) : fail('unbound', x)
  : x instanceof Pair ? compileCall(x)
  : x instanceof Code ? x.run
  : (_, k) => k(x)
const compileCall = ({ a, d }) => {
  const head = compile(a)
  let operands, seen, code
  return (e, k) => head(e, f => {
    if (f instanceof App) { operands ??= compileList(d); return operands(e, vs => () => combine(f.of, vs, e, k)) }
    if (!f?.prepare) return combine(f, d, e, k)
    if (seen !== f) { code = f.prepare(d); seen = f }
    return () => code(e, k)
  })
}
const compileList = xs => {
  if (xs === null) return (_, k) => k(null)
  const a = compile(xs.a), d = compileList(xs.d)
  return (e, k) => a(e, a => d(e, d => k(cons(a, d))))
}
const compileBody = xs => {
  if (xs === null) return (_, k) => k(undefined)
  const first = compile(xs.a)
  if (xs.d === null) return first
  const rest = compileBody(xs.d)
  return (e, k) => first(e, _ => () => rest(e, k))
}
const closure = (ps, ep, body, e, code) => new Op(
  (xs, caller, k) => {
    const inner = bind(ep, caller, bind(ps, xs, child(e)))
    return code ? () => code(inner, k) : evBody(body, inner, k)
  }, undefined, () => closure(ps, ep, body, e, code ?? compileBody(body)))
export const compiled = x =>                                  // a combiner's compiled copy, or an expression's code
  x instanceof App ? new App(compiled(x.of))
  : x instanceof Op ? x.again?.() ?? x
  : x instanceof Code ? x : new Code(compile(x))

// ---- delimited control: `outer` is a list of the continuations beyond each reset ----
let outer = null
const leave = v => { const { k, next } = outer; outer = next; return () => k(v) }
const within = (k, go) => { outer = { k, next: outer }; return go() }

// ---- primitives ----
const ground = Object.create(null)
const def = (name, v) => { ground[Symbol.for(name)] = v }
const operative = (name, run, prepare) => def(name, new Op(run, prepare))
const applicative = (name, f) =>
  def(name, new App(new Op((xs, _, k) => { const as = []; for (; xs; xs = xs.d) as.push(xs.a); return () => k(f(...as)) })))

operative('ϝ', ({ a: ps, d: { a: ep, d: body } }, e, k) => k(closure(ps, ep, body, e)),
  ({ a: ps, d: { a: ep, d: body } }) => { const code = compileBody(body); return (e, k) => k(closure(ps, ep, body, e, code)) })
operative('define', ({ a: p, d: { a: x } }, e, k) => ev(x, e, v => () => { bind(p, v, e); return k(undefined) }),
  ({ a: p, d: { a: x } }) => { const code = compile(x); return (e, k) => code(e, v => () => { bind(p, v, e); return k(undefined) }) })
operative('if', ({ a: c, d: { a: t, d: f } }, e, k) =>
  ev(c, e, v => v !== false ? ev(t, e, k) : f ? ev(f.a, e, k) : k(undefined)),
  ({ a: c, d: { a: t, d: f } }) => {
    const test = compile(c), yes = compile(t), no = compile(f ? f.a : undefined)
    return (e, k) => test(e, v => () => (v !== false ? yes : no)(e, k))
  })
operative('reset', (body, e, k) => within(k, () => evBody(body, e, leave)),
  body => { const code = compileBody(body); return (e, k) => within(k, () => code(e, leave)) })
const resume = k => new App(new Op(({ a: v }, _, k2) => within(k2, () => k(v))))
operative('shift', ({ a: name, d: body }, e, k) => evBody(body, bind(name, resume(k), child(e)), leave),
  ({ a: name, d: body }) => { const code = compileBody(body); return (e, k) => code(bind(name, resume(k), child(e)), leave) })
def('eval', new App(new Op(({ a: x, d: { a: env } }, _, k) => ev(x, env, k))))
// (macro f): an operative that evaluates, in the caller's environment, what f makes of its operands.
// f sees only the operands, so compiled code asks it once for each place it is used.
applicative('macro', f => new Op((xs, e, k) => combine(f, xs, e, x => ev(x, e, k)), xs => {
  let code
  return (e, k) => code ? code(e, k) : combine(f, xs, e, x => { code = compile(x); return () => code(e, k) })
}))
applicative('compile', compiled)

applicative('wrap', c => new App(c))
applicative('unwrap', c => c.of)
applicative('extend', e => child(e || null))            // (extend #f) is an empty environment
applicative('cons', cons)
applicative('car', p => p instanceof Pair ? p.a : fail('not a pair', p))
applicative('cdr', p => p instanceof Pair ? p.d : fail('not a pair', p))
applicative('pair?', x => x instanceof Pair)
applicative('null?', x => x === null)
applicative('symbol?', x => typeof x === 'symbol')
applicative('eq?', (a, b) => a === b)
applicative('+', (a, b) => a + b)
applicative('-', (a, b) => a - b)
applicative('*', (a, b) => a * b)
applicative('<', (a, b) => a < b)

// environments as data
applicative('bound?', (s, e) => s in e)
applicative('import', (from, to) => { Object.assign(to, from) })
applicative('operative?', x => x instanceof Op)

// text: positions are string indices, patterns are JavaScript regular expressions
const patterns = new Map
const pattern = p => patterns.get(p) ?? (patterns.set(p, new RegExp(p, 'uy')), patterns.get(p))
const equal = (a, b) => a === b || (a instanceof Pair && b instanceof Pair && equal(a.a, b.a) && equal(a.d, b.d))
applicative('equal?', equal)
applicative('string-append', (...ss) => ss.join(''))
applicative('string-length', s => s.length)
applicative('substring', (s, i, j) => s.slice(i, j))
applicative('symbol->string', s => Symbol.keyFor(s))
applicative('string->symbol', s => Symbol.for(s))
applicative('match-at', (p, s, i) => {                 // where a match starting at i ends, or #f
  const r = pattern(p); r.lastIndex = i
  return r.test(s) && r.lastIndex
})
applicative('read', s => list(...read(s)))
applicative('show', x => show(x))
applicative('error', why => { throw Error(why) })

// the outside world, lent by whoever runs this
export const host = {}
for (const name of ['print', 'file-text', 'beside', 'arguments']) applicative(name, (...xs) => host[name](...xs))

// ---- text ----
export const read = text => {
  const toks = text.match(/;[^\n]*|"(?:\\.|[^"\\])*"|[()']|[^\s()';"]+/g)?.filter(t => t[0] !== ';') ?? []
  let i = 0
  const datum = () => {
    const t = toks[i++]
    if (t === undefined) fail('unexpected end of input')
    if (t === '(') return tail()
    if (t === ')') fail('unexpected )')
    if (t === "'") return list(Symbol.for('quote'), datum())
    if (t[0] === '"') return JSON.parse(t)
    return t === '#t' ? true : t === '#f' ? false : isNaN(t) ? Symbol.for(t) : Number(t)
  }
  const tail = () => {
    if (toks[i] === ')') { i++; return null }
    if (toks[i] === '.') { i++; const x = datum(); if (toks[i++] !== ')') fail('expected )'); return x }
    return cons(datum(), tail())
  }
  const out = []
  while (i < toks.length) out.push(datum())
  return out
}
export const show = x => {
  if (x === undefined) return '#<void>'
  if (typeof x === 'symbol') return Symbol.keyFor(x)
  if (typeof x === 'string') return JSON.stringify(x)
  if (typeof x === 'boolean') return x ? '#t' : '#f'
  if (x === null) return '()'
  if (x instanceof Op) return '#<operative>'
  if (x instanceof App) return '#<applicative>'
  if (x instanceof Code) return '#<code>'
  if (x instanceof Pair) {
    const parts = []
    for (; x instanceof Pair; x = x.d) parts.push(show(x.a))
    return `(${parts.join(' ')}${x === null ? '' : ' . ' + show(x)})`
  }
  return typeof x === 'object' ? '#<environment>' : String(x)
}

// ---- running ----
export const evaluate = (x, e) => {
  let result
  outer = { k: v => { result = v }, next: null }        // the program itself is one big reset
  for (let t = ev(x, e, leave); t; ) t = t()
  return result
}
export const run = (text, e, through = x => x) => read(text).map(x => evaluate(through(x), e))

const prelude = `
(define quote (ϝ (x) _ x))
(define list (wrap (ϝ xs _ xs)))
(define λ (macro (ϝ (ps . body) _
  (list wrap (cons ϝ (cons ps (cons '_ body)))))))
(define here (ϝ () e e))
(define map (λ (f xs) (if (null? xs) () (cons (f (car xs)) (map f (cdr xs))))))
(define let (macro (ϝ (bindings . body) _
  (cons (cons λ (cons (map car bindings) body))
        (map (λ (b) (car (cdr b))) bindings)))))
(define cond (macro (ϝ ((test . body) . more) _
  (list if test (cons (cons λ (cons () body)) ()) (cons cond more)))))
(define else #t)
(define void (if #f #f))
(define not (λ (x) (eq? x #f)))
(define and (macro (ϝ (a b) _ (list if a b #f))))
(define or (macro (ϝ (a b) _
  (list (λ (v else) (if v v (else))) a (list λ () b)))))
(define append (λ (xs ys) (if (null? xs) ys (cons (car xs) (append (cdr xs) ys)))))
(define apply (λ (f xs) (eval (cons (unwrap f) xs) (here))))
`
export const environment = () => {
  const e = child(ground)
  run(prelude, e, compiled)
  return child(e)
}

// ---- node digamma.mjs [file argument ...]: run a file, or start a prompt ----
if (globalThis.process?.argv[1]?.endsWith('digamma.mjs')) {
  const { readFileSync } = await import('node:fs'), { dirname, isAbsolute, join, resolve } = await import('node:path')
  const e = environment(), [file, ...args] = process.argv.slice(2)
  const print = v => { if (v !== undefined) console.log(show(v)) }
  host.print = s => { console.log(s) }
  host['file-text'] = f => readFileSync(f, 'utf8')
  host.beside = (from, f) => isAbsolute(f) ? f : join(dirname(from), f)     // f, as the file `from` means it
  host.arguments = () => list(...args)
  // (load file through): run a file of S-expressions here, each passed through a function if one is given,
  // as in (load "x.vau" compile); paths are relative to the first file
  const literal = new Op(({ a: x }, _, k) => k(x))
  operative('load', (xs, e, k) => evList(xs, e, ({ a: f, d: through }) => evBody(list(...read(readFileSync(resolve(dirname(file), f), 'utf8'))
    .map(x => through ? list(ground[Symbol.for('eval')], list(through.a, list(literal, x)), e) : x)), e, _ => k(undefined))))
  try {
    if (file) for (const x of read(readFileSync(file, 'utf8'))) print(evaluate(x, e))
    else {
      const rl = (await import('node:readline')).createInterface({ input: process.stdin, output: process.stdout, prompt: 'ϝ> ' })
      rl.prompt()
      for await (const line of rl) { try { run(line, e).forEach(print) } catch (err) { console.log(err.message) } rl.prompt() }
    }
  } catch (err) { console.error(err.message); process.exitCode = 1 }
}
