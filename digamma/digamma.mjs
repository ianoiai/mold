// ϝ: a minimal evaluator. Everything that isn't a primitive below is defined in ϝ itself.

// ---- data: numbers, strings, booleans, symbols, null, and ----
class Pair { constructor(a, d) { this.a = a; this.d = d; this.code = undefined } }   // never changes, so its code is kept
class Env { constructor(up) { this.names = new Map; this.up = up } }
class Op { constructor(of, from = false) { this.of = of; this.from = from } }     // operative: operands -> code
// applicative: evaluates operands, then acts as `of`. js is the same as a JavaScript function, if there is one, and
// whole is [f, n] for f taking its n arguments one at a time
class App { constructor(of, note = false, js, whole) { this.of = of; this.note = note; this.js = js; this.whole = whole } }
const cons = (a, d) => new Pair(a, d)
const list = (...xs) => xs.reduceRight((d, a) => cons(a, d), null)
function* items(xs) { for (; xs; xs = xs.d) yield xs.a }
const fail = (why, x) => { throw Error(x === undefined ? why : `${why}: ${show(x)}`) }

const owner = (s, e) => { while (e && !e.names.has(s)) e = e.up; return e }
const ignore = Symbol.for('_')
const bind = (p, v, e) =>                              // match a tree of names against a value
  p === ignore ? e
  : typeof p === 'symbol' ? (e.names.set(p, v), e)
  : p === null ? (v === null ? e : fail('too many operands', v))
  : !(p instanceof Pair) ? fail('bad parameter', p)
  : v instanceof Pair ? bind(p.d, v.d, bind(p.a, v.a, e))
  : fail('missing operand', p)

// ---- evaluator: an expression is prepared once, as code: (environment, continuation) -> next step ----
// A step is a thunk, run by the loop in `evaluate`. A continuation that goes on to other code returns one,
// so that neither calls nor returns grow the stack.
const code = x =>
  typeof x === 'symbol' ? (e, k) => k(value(x, e))
  : x instanceof Pair ? x.code ??= call(x)
  : (_, k) => k(x)
const call = ({ a, d }) => {                           // keeps the code of the operative it last saw
  const head = code(a)
  let operands, seen, run
  return (e, k) => head(e, f => {
    if (f instanceof App) return (operands ??= each(d))(e, vs => () => combine(f.of, vs)(e, k))
    if (f !== seen) { run = combine(f, d); seen = f }
    return () => run(e, k)
  })
}
const combine = (f, xs) =>
  f instanceof Op ? f.of(xs)
  : f instanceof App ? (e, k) => each(xs)(e, vs => combine(f.of, vs)(e, k))
  : fail('not a combiner', f)
const each = xs => {
  if (xs === null) return (_, k) => k(null)
  const a = code(xs.a), d = each(xs.d)
  return (e, k) => a(e, a => d(e, d => k(cons(a, d))))
}
const body = xs => {
  if (xs === null) return (_, k) => k()
  const first = code(xs.a), rest = xs.d && body(xs.d)
  return rest ? (e, k) => first(e, _ => () => rest(e, k)) : first
}

// ---- delimited control: `outer` is a list of the continuations beyond each reset ----
let outer = null
const leave = v => { const { k, next } = outer; outer = next; return () => k(v) }
const within = (k, go) => { outer = { k, next: outer }; return go() }
const finish = start => {                             // run to the end, as one big reset
  const before = outer
  let result
  outer = { k: v => { result = v }, next: null, called: before !== null }
  try { for (let step = start(leave); step; ) step = step() } finally { outer = before }
  return result
}
export const evaluate = (x, e) => finish(k => code(x)(e, k))
// f, to be called from JavaScript, which no shift in f can get past. With n, it gets the arguments of n calls at once.
const direct = (f, n = 1) =>
  !(f instanceof App) ? fail('not a combiner', f)
  : n > 1 ? f.whole?.[1] === n ? direct(f.whole[0]) : (...vs) => vs.reduce((f, v) => direct(f)(v), f)
  : f.js ??= (...vs) => finish(k => combine(f.of, list(...vs))(null, k))
const curried = (f, n, got = []) => {
  const all = v => [...got, v], last = got.length === n - 1
  return new App(new Op(({ a: v }) => last ? combine(f.of, list(...all(v))) : (_, k) => k(curried(f, n, all(v)))), false,
    last ? v => direct(f)(...got, v) : v => curried(f, n, all(v)), got.length ? undefined : [f, n])
}

// ---- primitives ----
const applicative = f => new App(new Op(xs => (_, k) => { const vs = [...items(xs)]; return () => k(f(...vs)) }), false, f)
const ground = new Env(null)
const define = (wrap, fs) => { for (const name in fs) ground.names.set(Symbol.for(name), wrap(fs[name])) }

define(of => new Op(of), {
  'ϝ': ({ a: ps, d: { a: ep, d: xs } }) => {
    const run = body(xs)
    return (e, k) => k(new Op(xs => (caller, k) => () => run(bind(ep, caller, bind(ps, xs, new Env(e))), k), cons(cons(ps, xs), e)))
  },
  define: ({ a: p, d: { a: x } }) => (e, k) => code(x)(e, v => () => { bind(p, v, e); return k() }),
  if: ({ a: c, d: { a: t, d: f } }) => {
    const test = code(c), yes = code(t), no = body(f)
    return (e, k) => test(e, v => () => (v !== false ? yes : no)(e, k))
  },
  or: ({ a, d: { a: b } }) => { const first = code(a), rest = code(b); return (e, k) => first(e, v => v !== false ? k(v) : () => rest(e, k)) },
  quote: ({ a: x }) => (_, k) => k(x),
  reset: xs => { const run = body(xs); return (e, k) => within(k, () => run(e, leave)) },
  shift: ({ a: name, d: xs }) => {
    const run = body(xs), resume = k => new App(new Op(({ a: v }) => (_, k2) => within(k2, () => k(v))))
    return (e, k) => outer.called ? fail('shift without a reset, called from JavaScript') : run(bind(name, resume(k), new Env(e)), leave)
  },
})
const value = (s, e) => (owner(s, e) ?? fail('unbound', s)).names.get(s)
define(of => new App(new Op(of), false, (x, e) => typeof x === 'symbol' ? value(x, e) : evaluate(x, e)), {
  eval: ({ a: x, d: { a: e } }) => (_, k) => code(x)(e, k),
})

const patterns = {}                                    // text positions are string indices, patterns are JavaScript's
const equal = (a, b) => a === b || (a instanceof Pair && b instanceof Pair && equal(a.a, b.a) && equal(a.d, b.d))
define(applicative, {
  wrap: c => new App(c), unwrap: c => c.of, 'operative?': x => x instanceof Op,
  noted: (f, x) => new App(f.of, x, f.js, f.whole), note: f => f instanceof App && f.note,       // f, with something said about it
  closure: f => f instanceof App ? f.of.from ?? false : f.from,                  // what ϝ made f from: ((parameters . body) . environment), or the operative in macro
  curry: curried, uncurry: f => !!f.whole && list(...f.whole),                  // f, taking n arguments one at a time
  // (macro f): an operative that evaluates, in the caller's environment, what f makes of its operands.
  // f sees only the operands, so it is asked once for each place the operative is used.
  macro: f => new Op(xs => {
    let run
    return (e, k) => run ? run(e, k) : combine(f, xs)(e, x => { run = code(x); return () => run(e, k) })
  }, f),
  extend: e => new Env(e || null),                     // (extend #f) is an empty environment
  'bound?': (s, e) => !!owner(s, e),
  import: (from, to) => { for (const [s, v] of from.names) to.names.set(s, v) },
  cons, car: p => p instanceof Pair ? p.a : fail('not a pair', p), cdr: p => p instanceof Pair ? p.d : fail('not a pair', p),
  'pair?': x => x instanceof Pair, 'null?': x => x === null, 'symbol?': x => typeof x === 'symbol',
  'eq?': (a, b) => a === b, 'equal?': equal,
  kind: x => x === null || x instanceof Pair ? 'list' : x instanceof App ? 'function' : x instanceof Op ? 'operative' : x instanceof Env ? 'environment' : typeof x,
  '+': (a, b) => a + b, '-': (a, b) => a - b, '*': (a, b) => a * b, '<': (a, b) => a < b,
  'string-append': (...ss) => ss.join(''), 'string-length': s => s.length, substring: (s, i, j) => s.slice(i, j),
  'symbol->string': s => Symbol.keyFor(s), 'string->symbol': s => Symbol.for(s),
  'match-at': (p, s, i) => {                           // where a match starting at i ends, or #f
    const r = patterns[p] ??= new RegExp(p, 'uy'); r.lastIndex = i
    return r.test(s) && r.lastIndex
  },
  read: s => list(...read(s)), show: x => show(x), error: why => fail(why),
})
export const lend = fs => define(applicative, fs)      // more functions, from whoever runs this

// ---- text ----
export const read = text => {
  const toks = text.match(/;[^\n]*|"(?:\\.|[^"\\])*"|[()']|[^\s()';"]+/g)?.filter(t => t[0] !== ';') ?? []
  let i = 0
  const datum = () => {
    const t = toks[i++]
    return t === undefined ? fail('unexpected end of input')
      : t === '(' ? tail()
      : t === ')' ? fail('unexpected )')
      : t === "'" ? list(Symbol.for('quote'), datum())
      : t[0] === '"' ? JSON.parse(t)
      : t === '#t' || (t === '#f' ? false : isNaN(t) ? Symbol.for(t) : Number(t))
  }
  const tail = () => {
    if (toks[i] === ')') return i++, null
    if (toks[i] !== '.') return cons(datum(), tail())
    i++
    const x = datum()
    return toks[i++] === ')' ? x : fail('expected )')
  }
  const out = []
  while (i < toks.length) out.push(datum())
  return out
}
export const show = x => {
  if (x instanceof Pair) {
    const parts = []
    for (; x instanceof Pair; x = x.d) parts.push(show(x.a))
    return `(${parts.join(' ')}${x === null ? '' : ' . ' + show(x)})`
  }
  return x === null ? '()' : x === undefined ? '#<void>' : x === true ? '#t' : x === false ? '#f'
    : typeof x === 'symbol' ? Symbol.keyFor(x) : typeof x === 'string' ? JSON.stringify(x)
    : x instanceof Op ? '#<operative>' : x instanceof App ? '#<applicative>' : x instanceof Env ? '#<environment>' : String(x)
}

// ---- running ----
export const run = (text, e) => read(text).map(x => evaluate(x, e))
const prelude = `
(define list (wrap (ϝ xs _ xs)))
(define λ (macro (ϝ (ps . body) _ (list wrap (cons ϝ (cons ps (cons '_ body)))))))
(define here (ϝ () e e))
(define map (λ (f xs) (if (null? xs) () (cons (f (car xs)) (map f (cdr xs))))))
(define let (macro (ϝ (bindings . body) _
  (cons (cons λ (cons (map car bindings) body)) (map (λ ((_ x)) x) bindings)))))
(define cond (macro (ϝ ((test . body) . more) _
  (list if test (list (cons λ (cons () body))) (cons cond more)))))
(define else #t)
(define void (if #f #f))
(define not (λ (x) (eq? x #f)))
(define and (macro (ϝ (a b) _ (list if a b #f))))
(define append (λ (xs ys) (if (null? xs) ys (cons (car xs) (append (cdr xs) ys)))))
(define apply (λ (f xs) (eval (cons (unwrap f) xs) (here))))
`
export const environment = () => { const e = new Env(ground); run(prelude, e); return new Env(e) }

// ---- node digamma.mjs [file argument ...]: run a file, or start a prompt ----
if (globalThis.process?.argv[1]?.endsWith('digamma.mjs')) {
  const { existsSync, readFileSync } = await import('node:fs'), { dirname, isAbsolute, join, relative } = await import('node:path')
  const { createHash } = await import('node:crypto')
  const [file, ...args] = process.argv.slice(2), text = f => readFileSync(f, 'utf8')
  const beside = (from, f) => isAbsolute(f) ? f : join(dirname(from), f)      // f, as the file `from` means it
  // gen/a/b.vau for a/b.*, if there is one, when running a file in gen/
  const kept = f => join(dirname(file), relative(join(dirname(file), '..'), f)).replace(/\.\w+$/, '.vau'), generated = f => existsSync(kept(f)) && text(kept(f))
  const digest = s => createHash('sha1').update(s).digest('hex')
  lend({ print: s => { console.log(s) }, 'file-text': text, beside, generated, digest, arguments: () => list(...args) })
  // The definitions of a file in gen/, with functions that phagy/js.hypha compiled, if it did that for this source.
  // They still show what they were made from, which also says where: what they refer to is found there.
  // Its first line says what it was made with, all of which must still be the same: a digest, and files next to gen/.
  const makers = {}, maker = f => makers[f] ??= (g => existsSync(g) ? text(g) : '')(join(dirname(file), '..', f))
  const compiled = (f, source, forms) => {
    const js = existsSync(f) && text(f)
    if (!js) return forms
    const [, stamp, ...makers] = js.slice(0, js.indexOf('\n')).split(' ')
    if (stamp !== digest([source, ...makers.map(maker)].join(''))) return forms
    let made
    const make = e => new Function('symbol', 'cons', 'list', 'value', 'primitive', 'evaluate', 'direct', 'made', `${js}//# sourceURL=${f}`)(
      Symbol.for, cons, list, s => value(s, e), s => ground.names.get(s), x => evaluate(x, e), direct, (f, n = 1) => n > 1 ? curried(applicative(f), n) : applicative(f))
    const swap = name => applicative(f => {
      if (!(f instanceof App && f.of.from)) return f
      const g = (made ??= make(f.of.from.d))[name]
      if (g) g.of.from = f.of.from
      return g ?? f
    })
    const define = x => x instanceof Pair && (x.a === Symbol.for('define') || x.a === Symbol.for('%define')) && typeof x.d.a === 'symbol'
    return list(...[...items(forms)].map(x => define(x) ? list(x.a, x.d.a, list(swap(Symbol.keyFor(x.d.a)), x.d.d.a)) : x))
  }
  lend({ compiled: (f, source, forms) => compiled(kept(f).replace(/\.vau$/, '.js'), source, forms) })
  // (load file): run a file of S-expressions here; paths are relative to the first one
  define(of => new Op(of), { load: ({ a: f }) => (e, k) => {
    const from = beside(file, f), source = text(from)
    return body(compiled(from.replace(/\.vau$/, '.js'), source, list(...read(source))))(e, _ => k())
  } })
  const e = environment(), attempt = (text, failed) => {
    try { for (const x of read(text)) { const v = evaluate(x, e); if (v !== undefined) console.log(show(v)) } } catch (err) { failed(err.message) }
  }
  if (file) attempt(text(file), why => { console.error(why); process.exitCode = 1 })
  else {
    const rl = (await import('node:readline')).createInterface({ input: process.stdin, output: process.stdout, prompt: 'ϝ> ' })
    rl.prompt()
    for await (const line of rl) { attempt(line, why => console.log(why)); rl.prompt() }
  }
}
