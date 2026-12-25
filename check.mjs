import { execFile, execFileSync } from 'node:child_process'
import { cpSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from 'node:fs'
import { availableParallelism, tmpdir } from 'node:os'
// as many processes at once as there are cores. What is said of them is in the order they are written here
const away = mkdtempSync(tmpdir() + '/mold-'), here = process.cwd()
const waiting = [], left = [], results = []
let running = 0, names = process.pid * 1000
process.on('exit', () => { for (const f of [...left, away]) rmSync(f, { recursive: true, force: true }) })
for (const s of ['SIGINT', 'SIGTERM']) process.on(s, () => process.exit(1))
const started = () => { while (running < availableParallelism() && waiting.length) { running++; waiting.shift()() } }
const run = async (args, { env, cwd } = {}) => {
  await new Promise(go => { waiting.push(go); queueMicrotask(started) })
  return new Promise(done => execFile('node', args, { cwd, env: { ...process.env, ...env }, encoding: 'buffer', maxBuffer: 1e9, timeout: 180000 }, (e, out, err) => {
    running--; started(); done({ out, said: (out.toString() + err + (e?.killed ? 'it was stopped after 3 minutes' : '')).trim() })
  }))
}
const node = async (...a) => (await run(['digamma/digamma.mjs', ...a])).said
const is = (what, got, want) => results.push(Promise.resolve(got).then(got => ({ what, got, want })))
// a file of its own for each test, which messages call by the name it is given here
const file = (name, text) => { const at = name.replace('.', ++names + '.'); writeFileSync(at, text); left.push(at); return at }
const hypha = async (src, ...how) => { const f = file('_t.hypha', src); return (await node('gen/hypha.vau', ...how, f)).replaceAll(f, '_t.hypha') }
const files = readFileSync('build', 'utf8').match(/^files="(.*)"/m)[1].split(' ')
const compiled = async (kind, ...files) => (await run(['digamma/digamma.mjs', 'gen/hypha.vau', kind, ...files])).out
const as = async (code, args) => { const f = away + '/' + ++names + '.mjs'; writeFileSync(f, code); return (await run(['digamma/digamma.mjs', ...args], { env: { DIGAMMA: f } })).out.toString() }
const program = async (kind, src) => as(await compiled('--' + kind, file('_t.hypha', src)), []) // what it prints when it runs without the interpreter

// what takes longest is first, or all would wait for it at the end
is('gen/digamma.wasm makes itself', compiled('--wasm', 'digamma/digamma.hypha', ...files.map(f => f + '.hypha')).then(x => x.equals(readFileSync('gen/digamma.wasm'))), true)
// regexes, as automata on bytes: one that phagy makes, and one that has too many states for that
const regexes = `use "digamma/text.hypha"
use "regex/regex.hypha"
use "regex/bytes.hypha"
keywords "phagy/phagy.hypha"
def word = either [["in", 97, 123], ["in", 48, 58], character 95]
def email = seq [group 1 (some_of word), character 64, group 2 (seq [some_of word, some_of (seq [character 46, some_of word])])]
def find_email = phagy (\\t i -> matcher bytes all_forms false (find (group 0 email)) (no_groups 3) i t)
def ab = either [character 97, character 98]
def after_a r = find (seq [many ab, character 97, r])
def ten r = seq [r, r, r, r, r, r, r, r, r, r]
def many_states = seq [group 0 (after_a (ten ab)), group 1 (maybe (character 99))]
def too_many = phagy (\\t i -> automaton bytes all_forms false many_states (no_groups 2) i t)
def told xs = if empty xs | "" | join [(if xs.head == false | "-" | show_number xs.head), " ", told xs.tail]
def tell m = print (if m == false | "no" | told m)
def main _:
  tell (find_email "to: me@host.org, a@b" 0)
  tell (find_email "to: me@host.org, a@b" 6)
  tell (too_many "cabbbbbbbbbbbc" 0)
  tell (too_many "cabbbbbbbbbc" 0)
`
for (const kind of ['wasm', 'js']) is(`regexes as ${kind}`, program(kind, regexes), '4 15 4 6 7 15 \nno\n0 12 12 12 \nno\n')
// litmus says how many examples held. How many there are is counted here, so that none can be left out unseen
const examples = f => { let inside = false; return readFileSync(f, 'utf8').split('\n').filter(l => (/^\S/.test(l) && (inside = l.startsWith('litmus:')), inside && /^  (?!\/\/)\S/.test(l))).length }
const sum = said => said.split('\n').every(l => /^"\d+ ok"$/.test(l)) ? said.match(/\d+/g).reduce((a, b) => a + +b, 0) : said
const slow = ['actors/litmus-phagy.hypha', 'regex/litmus.hypha', 'UΓ/litmus-solver.hypha']
const litmus = execFileSync('git', ['ls-files', '-z', '*litmus*.hypha'], { encoding: 'utf8' }).split('\0').filter(f => /litmus[^/]*\.hypha$/.test(f) && f !== 'litmus/litmus.hypha')
for (const f of [...slow, ...litmus.filter(f => !slow.includes(f))]) is(f, node('gen/hypha.vau', f).then(sum), examples(f))
// the interpreter as JavaScript, running the translator, which it interprets
const script = compiled('--js', 'digamma/digamma.hypha')
for (const a of [['digamma/demo.vau'], ['gen/hypha.vau', '--translate', 'hypha/ops.hypha']])
  is(`the same in JavaScript: ${a}`, script.then(async x => await as(x, a) === (await run(['digamma/digamma.mjs', ...a])).out.toString()), true)
for (const f of files) is(`gen/${f}.vau is up to date`, node('gen/hypha.vau', '--translate', f + '.hypha'), readFileSync(`gen/${f}.vau`, 'utf8').trim())
// a program without the interpreter
const small = 'use "digamma/text.hypha"\ndef twice f x = f (f x)\ndef name = join ["ev", "en"]\ndef main _:\n  print (show_number (reset \\_ -> 1 + shift \\k -> twice k 40))\n  def even n = if n == 0 | name | odd (n - 1)\n  def odd n = if n == 0 | "odd" | even (n - 1)\n  print (odd 100001)\n  print (attempt (\\_ -> show_number (head 3)) \\why -> join [why.what, "\\n", attempt (\\_ -> error "mine") \\w -> w])\n'
for (const kind of ['wasm', 'js']) is(`a program as ${kind}`, program(kind, small), '42\neven\npair\nmine\n')
is('phagy on instructions', program('wasm', 'use "digamma/text.hypha"\nkeywords "phagy/phagy.hypha"\ndef sum = phagy (\\t -> byte_at t 0 + byte_at t 1)\ndef main _ = print (show_number (sum "ab"))\n'), '195\n')
// what the system calls later, and its faults
is('events', program('js', 'use "digamma/text.hypha"\nkeywords "wasm/struct.hypha"\nwasm word -> int: units "" "a.length"\nwasm any -> none: later "" "setTimeout(()=>run(()=>a.f1(20,()=>0)))"\ndef uncaught why = print "lost"\ndef main _:\n  print (show_number (units "a€" * 10 + units (join ["€", "uro"])))\n  later (\\n -> print (show_number (n + reset (\\_ -> 1 + shift \\k -> k (k 0)))))\n  later (\\n -> attempt (\\_ -> throw "a fault") print)\n  later (\\n -> head n)\n  later (\\n -> print "goes on")\n'), '24\n22\na fault\nlost\ngoes on\n')
{ // over 64 types, as their numbers are signed in some places
  const n = [...Array(40).keys()], names = i => n.slice(0, i + 1).map(j => 'a' + j).join(' ')
  is('many types', program('wasm', `use "digamma/text.hypha"\ndef twice f x = f (f x)\n${n.map(i => `def f${i} ${names(i)} = twice \\x -> x + ${names(i).replaceAll(' ', ' + ')}`).join('\n')}\ndef main _ = print (show_number (${n.map(i => `f${i} ${'1 '.repeat(i + 1)}0`).join(' + ')}))\n`), '1640\n')
}
const t = (want, src, prelude = 'use "hypha/prelude.hypha"\n') => is(src, hypha(prelude + src + '\n'), want)
const e = (line, why) => `_t.hypha:${line}: fruit: ${why}`
t('((4 "want" ("value" 5) "got" ("value" 3)) (5 "want" "a" "got" "_t.hypha:5: fruit: unbound nope") (6 "want" "a" "got" ("value" 1)))', 'keywords "litmus/litmus.hypha"\nlitmus:\n  5 = 1 + 2\n  fails "a" = nope\n  fails "a" = 1\n  6 = 6')
t('((5 "want" ("value" "4 : ℕ") "got" ("value" "3 : ℕ")))', 'use "UΠ/UΠ.hypha"\nkeywords "litmus/litmus.hypha"\nlitmus:\n  "3 : ℕ" = 3\n  "4 : ℕ" = 3', '')
t(e(4, 'unbound nope'), 'def f x:\n  x\n  nope'); t('line 2: unexpected (', '(1 + 2'); t('line 3: unexpected 2', '[1,\n        2, 3]')
is('patterns can be kept', hypha('def [a, _, b] = [1, 2, 3]\n', '--rewrite').then(x => x.split('\n')[0]), '(%define %a%b (%list 1 2 3))')
for (const f of ['lists', 'ops', 'prelude', 'language']) { // as in the middle of a build
  const copy = `${away}/${f}`
  for (const d of ['digamma', 'gen', 'hypha', 'mycelium', 'fruiting']) cpSync(d, `${copy}/${d}`, { recursive: true })
  writeFileSync(`${copy}/gen/hypha/${f}.vau`, readFileSync(`gen/hypha/${f}.vau`, 'utf8').replace('"', '"new '))
  is(`a new translation of ${f}`, run(['digamma/digamma.mjs', 'gen/hypha.vau', 'hypha/inuse.hypha'], { cwd: copy }).then(x => x.said), '15\n2')
}
is('any directory', run([here + '/digamma/digamma.mjs', here + '/gen/hypha.vau', here + '/hypha/inuse.hypha'], { cwd: '/' }).then(x => x.said), '15\n2')
is('rewritten ops reads back', node('gen/hypha.vau', '--rewrite', 'hypha/ops.hypha').then(x => /%define rule/.test(x)), true)
// functions of the language itself, from ϝ
const start = readFileSync('hypha/start.vau', 'utf8')
const ϝ = src => node(file('gen/_t.vau', `${start}\n(define language (start language))\n(define load (eval 'values_of runtime))\n${src}\n`))
is('compiled', ϝ(`(print (show (list (pair? (closure (eval 'groups language))) (pair? (closure (eval 'filter language))))))
(define d (load "hypha/prelude.hypha"))
(print (show (reset (+ 1 (car (((eval 'map d) (λ (x) (shift k (k (k x))))) '(1)))))))`), '(#t #t)\n3')
is('shift past compiled code', ϝ(`(define of (λ (x) (eval x language)))
(put (of 'hypha) 'odd (λ (s) (λ (ts) (shift k ts))))
(print (show (((of 'expression) ((((of 'new_scope) (of 'hypha)) runtime) "x")) (cdr (cdr (car (((of 'parse) "odd") (of 'plain_table))))))))`), '()')

// what the command prints of the demos, a line each
for (const [f, ...lines] of [
  ['hypha/inuse',
    '15',
    '2'],
  ['phagy/demo',
    '125',
    '120',
    '120'],
  ['U≡/demo',
    '"λ x0 → λ x1 → x1 : (x0 : U 0) → x0 → x0"',
    '"3 : ℕ"',
    '"5 : ℕ"',
    '"λ x0 → refl : (x0 : ℕ) → plus x0 0 ≡ x0"',
    '"9 : ℕ"',
    '"λ x0 → suc (suc x0) : ℕ → ℕ"',
    '"λ x0 → suc (ackermann 1 x0) : ℕ → ℕ"'],
  ['U≡/paths',
    '"5 : ℕ"'],
  ['U□/demo',
    '"6 : ℕ"',
    '"6402373705728000 : ℕ"',
    '"box (λ x0 → times x0 (times x0 (times x0 1))) : □ (ℕ → ℕ)"',
    '"8000 : ℕ"',
    '"box (λ x0 → plus (plus (times 1 x0) (times x0 1)) 0) : □ (ℕ → ℕ)"',
    '"75 : ℕ"',
    '"box (times 2 3) : □ ℕ"'],
  ['U÷/demo',
    '"fin 3 0 irr : Fin 3"',
    '"fin 4 1 irr : Fin 4"'],
  ['菌連/demo',
    '((1 2 3))',
    '((() (1 2)) ((1) (2)) ((1 2) ()))',
    '(("show_list" ("show_list" "show_nat")))',
    '(("λ" 0 ("λ" 1 ("λ" 2 (1 (0 2))))))',
    '(("λ" 0 ("λ" 1 ("λ" 2 ((0 2) (1 2))))))',
    '()'],
  ['菌連/α-demo',
    '(1)',
    '()',
    '(((a0 _1) "if" ("#" a0 _1)))',
    '(("→" ("→" _0 _0) ("→" _0 _0)))'],
  ['菌連/rules-demo',
    '(#t)',
    '(((((cons ℕ) zero) zero) (nil ℕ)))',
    '(((Vec ℕ) (suc zero)))',
    '((%λ (x0) (%λ (x1) ((((cons x0) zero) x1) (nil x0)))))',
    '()',
    '()',
    '(("U" 1))'],
  ['菌連/proofs',
    '"λ x0 → λ x1 → λ x2 → λ x3 → λ x4 → λ x5 → x4 (x3 x5) : (x0 : U 0) → (x1 : U 0) → (x2 : U 0) → (x0 → x1) → (x1 → x2) → x0 → x2"',
    '"cons ℕ 1 0 (cons ℕ 0 0 (nil ℕ)) : Vec ℕ 2"',
    '"λ x0 → refl : (x0 : ℕ) → plus x0 0 ≡ x0"',
    '"λ x0 → refl : (x0 : ℕ) → plus x0 0 ≡ x0"'],
  ['UΓ/demo',
    '"box (λ x0 → plus 2 x0) : □ (ℕ → ℕ)"',
    '"λ x0 → λ x1 → 2 : ℕ → ℕ → ℕ"',
    '"λ x0 → plus x0 x0 : ℕ → ℕ"',
    '"7 : ℕ"',
    '"2 : ℕ"',
    '"λ x0 → 1 : ℕ → ℕ"',
    '"8 : ℕ"'],
  ['UΓ/solver-demo',
    '"λ x0 → λ x1 → refl : (x0 : ℕ) → (x1 : ℕ) → times (plus x0 x1) (plus x0 x1) ≡ plus (times x0 x0) (plus (plus (times x0 x1) (plus (times x0 x1) 0)) (times x1 x1))"',
    '"λ x0 → λ x1 → unsolved : ℕ → ℕ → Unsolved"'],
  ['actors/demo',
    '(("screen" 1) ("screen" 3))',
    '(("screen" "expected number, got \\"a brick\\""))',
    '(("screen" 5))',
    '(("screen" "expected number, got \\"a brick\\""))',
    '(("screen" 7))']]) is(f, node('gen/hypha.vau', f + '.hypha'), lines.join('\n'))

// normalization inside U≡: the proof, and versions of it that must fail
const nbe = readFileSync('U≡/nbe.hypha', 'utf8')
is('nbe', node('gen/hypha.vau', 'U≡/nbe.hypha').then(x => x.split('\n').slice(1).join()), '"n_tt : NF 𝔹","n_ff : NF 𝔹"')
const broken = (a, b, why) => {
  if (!nbe.includes(a)) throw Error(a)
  is(`nbe with ${b}`, node('gen/hypha.vau', file('U≡/_n.hypha', nbe.replace(a, b))).then(x => x.includes(why)), true)
}
broken('| n_tt = tt', '| n_tt = ff', 'expected ff ≡ tt, got tt ≡ tt')
broken('0 (~ i) (eval A x)', '0 (~ i) (eval B y)', 'expected P A x, got P B y')
broken('⟨ i ⟩ n_k1 A B (stability A x @ i)', 'stability (B ⇒ A) (n_k1 A B x)', 'stability might not terminate')
broken('  | (nf n e) = e', '  | (nf n e) = refl t', 'expected embed A n ≡ t, got t ≡ t')

let ok = 0
for (const { what, got, want } of await Promise.all(results))
  if (got === want) ok++; else { process.exitCode = 1; console.log(`FAIL ${what}\n  got  ${got}\n  want ${want}`) }
console.log(ok, 'ok, and', litmus.map(examples).reduce((a, b) => a + b, 0), 'examples')
