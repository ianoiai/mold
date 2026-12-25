import { execFileSync, spawnSync } from 'node:child_process'
import { writeFileSync, readFileSync, rmSync } from 'node:fs'
const node = (...a) => { const r = spawnSync('node', ['digamma/digamma.mjs', ...a], { encoding: 'utf8' }); return (r.stdout + r.stderr).trim() }
let ok = 0
const is = (what, got, want) => { if (got === want) ok++; else { process.exitCode = 1; console.log(`FAIL ${what}\n  got  ${got}\n  want ${want}`) } }
const files = readFileSync('build', 'utf8').match(/^files="(.*)"/m)[1].split(' ')
for (const f of files)
  is(`gen/${f}.vau is up to date`, node('gen/hypha.vau', '--translate', f + '.hypha'), readFileSync(`gen/${f}.vau`, 'utf8').trim())
const compiled = (kind, ...files) => spawnSync('node', ['digamma/digamma.mjs', 'gen/hypha.vau', kind, 'digamma/digamma.hypha', ...files], { maxBuffer: 1e9 }).stdout
is('gen/digamma.wasm makes itself', compiled('--wasm', ...files.map(f => f + '.hypha')).equals(readFileSync('gen/digamma.wasm')), true)
// the interpreter as JavaScript, running the translator, which it interprets
writeFileSync('_program.mjs', compiled('--js'))
for (const a of [['digamma/demo.vau'], ['gen/hypha.vau', '--translate', 'hypha/ops.hypha']])
  is(`the same in JavaScript: ${a}`, spawnSync('node', ['digamma/digamma.mjs', ...a], { env: { ...process.env, DIGAMMA: process.cwd() + '/_program.mjs' } }).stdout.equals(spawnSync('node', ['digamma/digamma.mjs', ...a]).stdout), true)
// a program without the interpreter
writeFileSync('_t.hypha', 'use "digamma/text.hypha"\ndef twice f x = f (f x)\ndef name = join ["ev", "en"]\ndef main _:\n  print (show_number (reset \\_ -> 1 + shift \\k -> twice k 40))\n  def even n = if n == 0 | name | odd (n - 1)\n  def odd n = if n == 0 | "odd" | even (n - 1)\n  print (odd 100001)\n  print (attempt (\\_ -> show_number (head 3)) \\why -> join [why.what, "\\n", attempt (\\_ -> error "mine") \\w -> w])\n')
for (const kind of ['wasm', 'js']) {
  writeFileSync('_program.mjs', spawnSync('node', ['digamma/digamma.mjs', 'gen/hypha.vau', '--' + kind, '_t.hypha']).stdout)
  is(`a program as ${kind}`, spawnSync('node', ['digamma/digamma.mjs'], { env: { ...process.env, DIGAMMA: process.cwd() + '/_program.mjs' }, encoding: 'utf8' }).stdout, '42\neven\npair\nmine\n')
}
writeFileSync('_t.hypha', 'use "digamma/text.hypha"\nkeywords "phagy/phagy.hypha"\ndef sum = phagy (\\t -> byte_at t 0 + byte_at t 1)\ndef main _ = print (show_number (sum "ab"))\n')
writeFileSync('_program.mjs', spawnSync('node', ['digamma/digamma.mjs', 'gen/hypha.vau', '--wasm', '_t.hypha']).stdout)
is('phagy on instructions', spawnSync('node', ['digamma/digamma.mjs'], { env: { ...process.env, DIGAMMA: process.cwd() + '/_program.mjs' }, encoding: 'utf8' }).stdout, '195\n')
// what the system calls later, and its faults
writeFileSync('_t.hypha', 'use "digamma/text.hypha"\nkeywords "wasm/struct.hypha"\nwasm word -> int: units "" "a.length"\nwasm any -> none: later "" "setTimeout(()=>run(()=>a.f1(20,()=>0)))"\ndef uncaught why = print "lost"\ndef main _:\n  print (show_number (units "a€" * 10 + units (join ["€", "uro"])))\n  later (\\n -> print (show_number (n + reset (\\_ -> 1 + shift \\k -> k (k 0)))))\n  later (\\n -> attempt (\\_ -> throw "a fault") print)\n  later (\\n -> head n)\n  later (\\n -> print "goes on")\n')
writeFileSync('_program.mjs', spawnSync('node', ['digamma/digamma.mjs', 'gen/hypha.vau', '--js', '_t.hypha']).stdout)
is('events', spawnSync('node', ['digamma/digamma.mjs'], { env: { ...process.env, DIGAMMA: process.cwd() + '/_program.mjs' }, encoding: 'utf8' }).stdout, '24\n22\na fault\nlost\ngoes on\n')
// a drawing's text is its file, for every file, and names lead to where they are from
const sources = execFileSync('git', ['ls-files', '-z'], { encoding: 'utf8' }).split('\0').filter(f => f && !f.startsWith('gen/'))
const page = spawnSync('node', ['digamma/digamma.mjs', 'gen/agar.vau', ...sources], { encoding: 'utf8', maxBuffer: 1e9 }).stdout.split('\n<h2 id="').slice(1)
const drawn = sources.map((f, i) => (page[i] ?? '').slice((page[i] ?? '').indexOf('<pre>') + 5, (page[i] ?? '').lastIndexOf('</pre>')))
is('drawings are their files', sources.filter((f, i) => drawn[i].replace(/<[^>]*>/g, '').replaceAll('&lt;', '<').replaceAll('&amp;', '&') !== readFileSync(f, 'utf8')).join(' '), '')
const whole = node('gen/agar.vau', '--page', 'hypha/prelude.hypha', 'gen/hypha/prelude.vau')
is('the page has its files', [/<article class="" data-file="hypha\/prelude.hypha">/, /<pre data-kept data-file="gen\/hypha\/prelude.vau">/, /^<!DOCTYPE html>/].every(x => x.test(whole)) && !/@(page|looks|files|kept)@/.test(whole.slice(0, 200) + whole.slice(-400)), true)
writeFileSync('_program.mjs', spawnSync('node', ['digamma/digamma.mjs', 'gen/hypha.vau', '--js', 'agar/page/page.hypha'], { maxBuffer: 1e9 }).stdout)
is('the page is a program', (await import('./_program.mjs')).default.length, 2)
is("a pattern's names are drawn as names", /<span class="local">v<\/span>, <span class="local">b<\/span>\] <span class="sign">=<\/span>/.test(drawn[sources.indexOf('wasm/core.hypha')]), true)
is('ℕ in another file', drawn[sources.indexOf('UΓ/arithmetic.hypha')].includes('<a href="#UΠ/UΠ.hypha:5">ℕ</a>'), true)
is('names by what they are', ['<a class="keyword" href="#hypha/language.hypha:n">def</a>', '<a class="operator" href="#hypha/prelude.hypha:n">and</a>', '<a class="builtin" href="#hypha/language.hypha">empty</a>', '<span class="constant">true</span>'].filter(x => !drawn[sources.indexOf('UΠ/rules.hypha')].replace(/:\d+"/g, ':n"').includes(x)).join(' '), '')
is('a parameter', drawn[sources.indexOf('hypha/prelude.hypha')].includes('<span class="local">f</span>'), true)
{ // over 64 types, as their numbers are signed in some places
  const n = [...Array(40).keys()], names = i => n.slice(0, i + 1).map(j => 'a' + j).join(' ')
  writeFileSync('_t.hypha', `use "digamma/text.hypha"\ndef twice f x = f (f x)\n${n.map(i => `def f${i} ${names(i)} = twice \\x -> x + ${names(i).replaceAll(' ', ' + ')}`).join('\n')}\ndef main _ = print (show_number (${n.map(i => `f${i} ${'1 '.repeat(i + 1)}0`).join(' + ')}))\n`)
  writeFileSync('_program.mjs', spawnSync('node', ['digamma/digamma.mjs', 'gen/hypha.vau', '--wasm', '_t.hypha']).stdout)
  is('many types', spawnSync('node', ['digamma/digamma.mjs'], { env: { ...process.env, DIGAMMA: process.cwd() + '/_program.mjs' }, encoding: 'utf8' }).stdout, '1640\n')
}
rmSync('_program.mjs')
const t = (want, src, prelude = 'use "hypha/prelude.hypha"\n') => { writeFileSync('_t.hypha', prelude + src + '\n'); is(src, node('gen/hypha.vau', '_t.hypha'), want) }
t('("not a pair: 3")\n(1 2)\n7', 'attempt (\\_ -> head 3) (\\why -> [why])\nattempt (\\_ -> error [1, 2]) (\\why -> why)\nattempt (\\_ -> 7) (\\why -> why)')
t('("a")\n"x: a gloss can\'t change text"\n"x: a gloss can\'t change text"', 'text_in (made_by "x" ["a", ""] (boxed "b" "a")) []\nattempt (\\_ -> made_by "x" ["a"] []) (\\why -> why)\nattempt (\\_ -> made_by "x" ["a", "b"] ["b", "a"]) (\\why -> why)', 'use "agar/gloss.hypha"\n')
const e = (line, why) => `_t.hypha:${line}: fruit: ${why}`
t('5', '1 * 2 + 3'); t('9', '10 - 3 + 2'); t('#t', '1 + 2 * 3 == 7'); t('"abc"', '"a" ++ "b" ++ "c"'); t('5', '10 - 3 - 2')
t(e(2, 'no precedence between + and ++'), '1 + 2 ++ 3')
t(e(2, 'no common associativity for == and <'), '1 == 2 < 3')
t(e(4, 'no common associativity for - and <+'), 'infixr <+ ~like +\ndef <+ a b = a\n1 - 2 <+ 3')
t(e(8, 'precedence cycle between <+ and +>'), 'infixl <+ ~over +>\ninfixl +> ~over ^\ninfixl ^ ~over <+\ndef <+ a b = a\ndef +> a b = b\ndef ^ a b = b\n1 <+ 2 +> 3')
t(e(4, 'no precedence between * and +++'), 'infixl +++ ~over +\ndef +++ a b = a * 10 + b\n1 * 2 +++ 3')
t('5', 'def ⊕ a b = a + b\n2 ⊕ 3'); t(e(3, 'no precedence between ⊕ and +'), 'def ⊕ a b = a + b\n2 ⊕ 3 + 1')
t(e(2, 'no precedence between * and +'), 'def h + = 2 * 3 + 1')          // found although h is never called
t('21', 'def go x = 1 + x <+> 2\ninfixl <+> ~over +\ndef <+> a b = a * b\ngo 10')
t('41', 'def go x = 1 + twice x\nmacro twice a = a + a\ngo 20')
t('6', 'infixl a1 ~like b1\ninfixl b1 ~like a1\ndef a1 x y = x + y\n1 a1 2 a1 3')
t('3', '(\\x -> x + 1) 2'); t('22', '1 + if 1 == 2 | 10 | 20 + 1'); t('(1 5)', '[1, 2 + 3]')
const or2 = 'macro or2 a b = (\\t -> if t | t | b) a\ndef t = 5\n'
t('5', or2 + 'or2 false (or2 false t)'); t('10', or2 + '(or2 false t) + or2 false t'); t('5', or2 + 'macro or3 a b c = or2 a (or2 b c)\nor3 false false t')
t('7', or2 + 'def g if = or2 false if\ng 7'); t('5', or2 + 'def g or2 = or2\ng 5')
t('12', 'def f x:\n  macro m a = a + x\n  m 2\nf 10'); t('8', 'def f x:\n  def y = x + 1\n  y * 2\nf 3')
t(e(4, 'unbound nope'), 'def f x:\n  x\n  nope'); t(e(2, 'if needs two alternatives'), 'if true | 1'); t(e(2, 'def can only start a line'), '1 + def'); t(e(2, 'missing body'), 'def x')
t('line 2: unexpected (', '(1 + 2'); t('line 3: unexpected 2', '[1,\n        2, 3]'); t('120', 'def fact n:\n  if n == 0\n  | 1\n  | n * fact (n - 1)\nfact 5')
t('1', 'if false\n| 0\n| if true\n  | 1\n  | 2')
// x.f, without spaces, is (f x), in any language on this notation
const fields = 'def type = head\ndef rest = tail\ndef twice x = [x, x]\ndef p = [1, 2]\n'
t('1', fields + 'p.type'); t('((1 2) (1 2))', fields + 'twice p'); t('(1 1)', fields + 'twice p.type'); t('5', fields + 'p.type + p.rest.type * 2')
t('2', fields + '(twice p).rest.type.rest.type'); t('7', fields + '[6, 7].rest.type'); t('(1)', fields + 'map (\\x -> x.type) [p]'); t('(1 1)', fields + 'type (twice p.type) == p.type and p.type.twice')
for (const x of ['p . type', 'p .type', 'p. type', 'p.0']) t(e(6, 'unbound .'), fields + x)
// record: lists, with functions for the places in them
const point = 'record point: x y\nrecord named:\n  x           // where\n  tag\ndef p = point 1 2\ndef q = named p "q"\n'
t('(1 2)', point + 'p'); t('3', point + 'p.x + p.y'); t('2', point + 'q.x.y'); t('(1 (1 2))', point + 'map x [p, q]')
t(e(8, 'y is already a field, in another place'), point + 'record bad: y'); t(e(2, 'expected record name: field ...'), 'record p'); t(e(2, 'expected record name: field ...'), 'record p: 3')
t('5', 'def head = 1\nrecord pair: one two\n(pair head 4).two + (pair head 4).one'); t('2', 'def f a:\n  record pair: one two\n  (pair a 2).two\nf 1')
writeFileSync('_u.hypha', 'use "hypha/prelude.hypha"\nrecord point: x y\n'); t('2', 'use "_u.hypha"\n(point 1 2).y'); t(e(3, 'y is already a field, in another place'), 'use "_u.hypha"\nrecord bad: y'); rmSync('_u.hypha')
// lists in place of names, and match
t('((1 2) 3 4)', 'def f [x, [_, y]] z = [x, y, z]\ndef g [a, b] = [a, b]\nf [(g [1, 2]), [0, 3]] 4'); t('3', '(\\[a, b] -> a + b) [1, 2]'); t('30', 'let [a, b] = [5, 6]: a * b')
t('16', 'def [p, _, q] = [7, 8, 9]\np + q'); t('(2 1)', 'def f v:\n  def [a, b] = v\n  [b, a]\nf [1, 2]'); t('(1 2)', '(\\[a, b] -> (\\[b, _] -> [a, b]) [2, 3]) [1, 9]')
t('(text (a b) (short b) two (three b) nested none one no no no)'.replace(/text|two|nested|none|one\b|no\b/g, '"$&"').replace('short', '"short"').replace('three', '"three"').replace(/\b[ab]\b/g, '"$&"'), `def size c = match c
  | kind c == "string" = "text"
  | ["let", x, b] and b == "b" and x == "x" = ["short", b]
  | ["let", x, b] = [x, b]
  | ["if", _] = "two"
  | ["if", a, b] = ["three", b]
  | [["a", 1]] = "nested"
  | [] = "none"
  | [_] = "one"
  | otherwise = "no"
map size ["", ["let", "a", "b"], ["let", "x", "b"], ["if", 1], ["if", "a", "b"], [["a", 1]], [], [3], [["a"], 1], 5, ["let", 1]]`)
t('("two" 6)', 'def h x:\n  def y = x + 1\n| y == 2 = "two"\n| otherwise = y\n[h 1, h 5]'); t(e(2, 'match needs alternatives'), 'match 1'); t(e(2, 'a pattern has names, texts, numbers and lists of them'), '\\[(f x)] -> 1')
writeFileSync('_t.hypha', 'def [a, _, b] = [1, 2, 3]\n'); is('patterns can be kept', node('gen/hypha.vau', '--rewrite', '_t.hypha').split('\n')[0], '(%define %a%b (%list 1 2 3))')
is('operator-lines', node('gen/hypha.vau', 'hypha/inuse.hypha'), '15\n2')
for (const f of ['lists', 'ops', 'prelude', 'language']) { // as in the middle of a build
  const was = readFileSync(`gen/hypha/${f}.vau`, 'utf8'); writeFileSync(`gen/hypha/${f}.vau`, was.replace('"', '"new '))
  is(`a new translation of ${f}`, node('gen/hypha.vau', 'hypha/inuse.hypha'), '15\n2'); writeFileSync(`gen/hypha/${f}.vau`, was)
}
is('any directory', spawnSync('node', [process.cwd() + '/digamma/digamma.mjs', process.cwd() + '/gen/hypha.vau', process.cwd() + '/hypha/inuse.hypha'], { cwd: '/', encoding: 'utf8' }).stdout.trim(), '15\n2')
const vau = node('gen/hypha.vau', '--rewrite', 'hypha/ops.hypha'); is('rewritten ops reads back', /%define rule/.test(vau), true)
writeFileSync('_tiny.hypha', `use "fruiting/fruiting.hypha"
def tiny = extend false
map (\\x -> variable tiny (symbol x)) ["f", "x"]
put tiny (symbol "twice") \\s ts -> let [x, rest] = term s ts: [[symbol "+", x, x], rest]
announces tiny (symbol "let") \\s ts:
  variable s ts.head
  \\_ -> [[symbol "define", ts.head, expression s ts.tail.tail]]
stage (new_scope tiny (extend false) "_t.hypha") (parse_file "_t.hypha")`)
writeFileSync('_t.hypha', 'let y = f [x, twice (f x)]\nf y')
is('another language on the same pass', node('gen/hypha.vau', '_tiny.hypha').split('\n').at(-1), '((define y (f (%list x (+ (f x) (f x))))) (f y))')
rmSync('_tiny.hypha'); rmSync('_t.hypha')
// infix keywords, let, and keywords written in hypha
t('#f', '1 == 2 and head []'); t('#t', '1 == 1 and 2 == 2 or head []'); t('9', 'let x = 1 + 2: x * x')
t('((+ 1) 2)', 'def quote = ϝ x e -> x\nquote (1 + 2)'); t('5', 'def or2 = ϝ a b e -> (\\t -> if t | t | eval b e) (eval a e)\nor2 5 (head [])')
t('6', 'let x = 2:\n  let y = x + 1:\n    x * y'); t('1', 'let x = 1:\n  let y = x:\n    let x = 5: y')

// UΠ: the core, without paths, and with a type former from elsewhere: a unit type whose values are all the same
const c = (want, src) => t(want, src, 'use "UΠ/UΠ.hypha"\n')
c('"3 : ℕ"', 'def plus:\n  ℕ → ℕ → ℕ\n  | 0 n = n\n  | (suc m) n = suc (plus m n)\nplus 1 2')
c('_t.hypha:2: fruit: unbound refl', 'refl 0'); c('_t.hypha:2: fruit: unbound ≡', 'ℕ ≡ ℕ')
writeFileSync('_u.hypha', `use "UΠ/rules.hypha"
former "⊤":
  element _ _ _ = ["unit"]
  read _ _ _ = data ["unit"]
  same _ _ _ _ = true
def keywords = [["⊤", constant (typed (data ["⊤"]) ["U", 0])], ["⋆", constant (typed (data ["unit"]) ["⊤"])]]
`)
const unit = (want, src) => t(want, src, 'use "UΠ/UΠ.hypha"\nkeywords "_u.hypha"\n')
unit('"⊤ : U 0"', '⊤'); unit('_t.hypha:3: expected ℕ, got ⊤', 'def n : ℕ = ⋆')
unit('"λ x0 → λ x1 → λ x2 → x2 : (x0 : ⊤ → U 0) → ⊤ → x0 unit → x0 unit"', 'def all : Π (P : ⊤ → U 0) (x : ⊤) → P x → P ⋆ = λ (P : ⊤ → U 0) (x : ⊤) (p : P x) → p\nall')
rmSync('_u.hypha')
// a variable that is decided after the value of a call was asked for: patterns do that
writeFileSync('_u.hypha', `use "UΠ/rules.hypha"
def late s ts:
  def t = value s (term s ts).result
  def f = (term s (tail ts)).result
  def n = assume s (symbol "n") t
  def e = application n.scope f (term n.scope [symbol "n"]).result
  def now_text _ = text (quote t (value n.scope e) 0)
  def before = now_text 0
  def _ = solve_one n.scope t (evaluate n.scope n.own) (value s (number s 2))
  parsed (before ++ ", " ++ now_text 0) (tail (tail ts))
def keywords = [["late", late]]
`)
t('"suc n, 3"', 'late ℕ suc', 'use "UΠ/UΠ.hypha"\nkeywords "_u.hypha"\n')
rmSync('_u.hypha')
// phagy: what is left, and that it does the same
is('phagy demo', node('gen/hypha.vau', 'phagy/demo.hypha').split('\n').join(), '125,120,120')
const partly = 'use "hypha/prelude.hypha"\nkeywords "phagy/phagy.hypha"\n'
const p = (want, src, value) => {
  writeFileSync('_t.hypha', partly + src + '\n')
  is(src, node('gen/hypha.vau', '--rewrite', '_t.hypha').split('\n').at(-1), want)
  if (value !== undefined) is(src, node('gen/hypha.vau', '_t.hypha').split('\n').at(-1), value)
}
const pow = 'def pow x n = if n == 0 | 1 | x * pow x (n - 1)\n'
p('(%λ (%1) ((* %1) ((* %1) ((* %1) 1))))', pow + 'phagy (\\x -> pow x 3)'); p('8', pow + 'phagy (pow 2 3)')
p('(((%λ () (%define %f0 (%λ (%2) (%if ((== %2) 0) 1 ((* 2) (%f0 ((- %2) 1)))))) (%λ (%1) (%f0 %1)))) 10)', pow + 'phagy (\\n -> pow 2 n) 10', '1024')
p('(%λ (%1) (%λ (%2) ((pow %1) %2)))', pow + 'phagy (\\x -> \\n -> pow x n)')                                  // nothing to gain
p('(%λ (%1) (%λ (%2) ((+ %2) 1)))', 'def look k env = if head (head env) == k | head (tail (head env)) | look k (tail env)\nphagy (\\a -> \\b -> look "y" [["x", a], ["y", b + 1]])')
p('(%λ (%1) ((%λ (%2) (%if %2 %2 ((+ %1) 1))) ((== %1) 1)))', 'def or2 = ϝ a b e -> (\\t -> if t | t | eval b e) (eval a e)\nphagy (\\x -> or2 (x == 1) (x + 1))')
p('((%λ (%1) (%if %1 (head (%list)) 2)) false)', 'phagy (\\x -> if x | head [] | 2) false', '2'); p('(%λ (%1) ((%λ (_) 1) (head %1)))', 'phagy (\\x -> (\\y -> 1) (head x))')   // it can still fail
p('((%λ (%1) ((%λ (%2) ((* %2) %2)) ((+ %1) 1))) 2)', 'phagy (\\x -> (\\y -> y * y) (x + 1)) 2', '9')                           // once
p('(%λ (%1) ((+ %1) 3))', 'def f a:\n  def [x, [y]] = [a, [3]]\n  match ["+", x, y]\n  | ["-", x, y] = x - y\n  | ["+", x, y] = x + y\nphagy (\\a -> f a)')
p('(%λ (%1) ((+ %1) 2))', 'record point: x y\nphagy (\\a -> (point a 2).x + (point a 2).y)')                               // records cost nothing afterwards
const left = src => { writeFileSync('_t.hypha', partly + src + '\n'); return node('gen/hypha.vau', '--rewrite', '_t.hypha').split('\n').at(-1) }
is('it stops when arguments grow', left('def up n x = if x == n | n | up (n + 1) x\nphagy (\\x -> up 0 x)').match(/up \d+/g)?.join(), 'up 1')
t('15', 'def walk t k = if kind t == "number" | k t | walk (head t) (\\l -> walk (head (tail t)) (\\r -> k (l + r)))\ndef a = phagy (\\t -> walk t (\\x -> x))\na [[1, 2], [3, [4, 5]]]', partly)   // or continuations do
// a continuation is written once, however deep they are nested
p('(%λ (%1) ((%λ (%7) ((tree %1) %7)) (%λ (%2) ((%λ (%5) ((tree %2) %5)) (%λ (%3) ((* %3) %3))))))', 'def tree n k = if n < 2 | k n | tree (n - 1) (\\l -> tree (n - 2) (\\r -> k (l + r)))\nphagy (\\n -> tree n (\\a -> tree a (\\b -> b * b)))')
p('(%λ (%1) ((%λ (%2) ((%λ (%3) (%if (empty %2) (%list %3 3) ((%λ (%5) ((%λ (%7) ((rev %5) %7)) (%list (head %2) %3 3))) (tail %2)))) (head %1))) (tail %1)))', 'def rev xs ys = if empty xs | ys | rev (tail xs) (cons (head xs) ys)\nphagy (\\xs -> rev (tail xs) (cons (head xs) [3]))')
t('(12 28)', 'def up f n x = if x < n | f n | up f (n + 1) x\ndef a = phagy (\\x -> up (\\y -> y * 4) 0 x)\n[a 2, a 6]', partly)                       // and one that stays the same is known
t('(1 0)', 'def f k n = if n == 0 | k n | f (\\x -> k (x + 1)) (n - 1)\ndef a = phagy (\\n -> f (\\x -> x) n)\n[a 1, a 5 - 5]', partly)
t('(13024 27000)', 'def f n x = if n == 0 | x | (if x < 1000 | f (n - 1) (x * 2) | f (n - 1) (x + 1000))\ndef a = phagy (\\x -> f 22 x)\n[a 1, a 5000]', partly)   // 2^22 ways
t('(3 (2 2))', 'def at n xs = if n == 0 | head xs | at (n - 1) (tail xs)\ndef pick x xs = if head xs == x | 1 | 2\ndef a = phagy (\\x -> at 1 [1, x])\ndef b = phagy (\\x -> [pick 1 [x], pick 3 [x]])\n[a 3, b 2]', partly)   // what only passes on x runs as it is
// a function is known by what it captured, so one that is made again is the same, and in one that counts, only the number is unknown
const machine = 'def feed events a b = if empty events | [] | a (head events) \\m a -> b m \\out b -> cons out (feed (tail events) a b)\ndef double m next = next (m + m) double\ndef flip m next = next m flop\ndef flop m next = next 0 flip\ndef count n m next = next [n, m] (count (n + 1))\n'
is('behaviours leave a loop', left(machine + '[phagy (\\events -> feed events double flip), phagy (\\events -> feed events double (count 0))]').match(/feed|double|flip|flop|count|define/g).join(), 'define,define')
t('((2 0 6 0) ((0 2) (1 4) (2 6)))', machine + 'def a = phagy (\\events -> feed events double flip)\ndef b = phagy (\\events -> feed events double (count 0))\n[a [1, 2, 3, 4], b [1, 2, 3]]', partly)
t('(1 5)', 'def e = extend false\nput e (symbol "n") 1\ndef a = phagy (\\x -> let n = eval (symbol "n") e: let _ = put e (symbol "n") x: [n, eval (symbol "n") e])\na 5', partly)   // a file's environment can change
const fed = 'def feed events a = if empty events | [] | a (head events) \\out b -> cons out (feed (tail events) b)\n'
t('((1 0) (2 1) (3 2))', fed + 'def other n:\n  def unused = 0\n  \\m next -> next [m, n] (other (n + 1))\ndef a = phagy (\\events -> feed events (other 0))\na [1, 2, 3]', partly)   // n is captured, though not in the first line
t('((#t (#t)) (#f (#f)))', 'def grow b xs x = if x == xs | [b, map (\\y -> b) [1]] | grow (not b) (cons 1 xs) x\ndef a = phagy (\\x -> grow true [] x)\n[a [1, 1, 1, 1], a [1, 1, 1, 1, 1]]', partly)   // an unknown can start as false
t('(0 0 1 2 2)', fed + 'def bump n m next = if m == 1 | next n (bump n) | next n (bump (n + 1))\ndef a = phagy (\\events -> feed events (bump 0))\na [1, 2, 3, 1, 1]', partly)   // n is a loop's, until it grows
t('(2 3 4)', fed + 'def adds f m next = next (f m) (adds (+ 1))\ndef a = phagy (\\events -> feed events (adds (+ 1)))\na [1, 2, 3]', partly)   // + 1 is the same each time
t('(#t #t #f #f #f)', 'def go n xs b = if n == 0 | b | go (n - 1) (cons 0 xs) (empty xs)\ndef a = phagy (\\n xs -> go n xs (empty xs))\n[a 0 [], a 1 [], a 3 [], a 0 [1], a 3 [1]]', partly)   // a list of zeroes grows too
// attempt, and an if on something unknown that gives a function: both ways get what comes after
is('an if that gives a function', left('phagy (\\x -> (if x == 1 | \\z -> z + 1 | \\z -> z * 2) 4)'), '(%λ (%1) (%if ((== %1) 1) 5 8))')
is('a caught fault', left('phagy (\\x -> (attempt (\\_ -> let y = head x: \\z -> [y, z]) (\\why -> \\z -> z)) 5)'), '(%λ (%1) ((%λ (%3) (%if (head %3) (%list (head (tail %3)) 5) 5)) ((attempt (%λ (_) (%list #t (head %1)))) (%λ (%2) (%list #f %2)))))')
{
  const both = ['attempt (\\_ -> attempt (\\_ -> head x) (\\w -> head (tail x))) (\\w -> [w, "out"])', 'attempt (\\_ -> if x == 1 | head x | [x]) (\\w -> ["bad", w])',
    'attempt (\\_ -> let y = head x: attempt (\\_ -> y + 1) (\\_ -> error "in")) (\\w -> [w, "out"])', '(attempt (\\_ -> counting x 0) (\\w -> \\z -> [w, z]))',
    'attempt (\\_ -> (if x == 1 | \\z -> head z | \\z -> z + x) 4) (\\w -> w)', 'attempt (\\_ -> 1) (\\w -> x)'].map(b => `(\\x -> ${b})`)
  t(Array(both.length).fill('#t').join('\n'), `def counting x n = if empty x | n | attempt (\\_ -> counting (tail x) (n + head x)) (\\w -> [w, n])
def all f = map (\\x -> attempt (\\_ -> f x) (\\w -> ["failed", w])) [1, [1, 2], [], ["a", 3], "s", [2, 5, "x"]]
${both.map((b, i) => `def a${i} = ${b}\ndef b${i} = phagy ${b}\nshow (all a${i}) == show (all b${i})`).join('\n')}`, partly)
}
{ // shift and reset, with what comes after as a function of the program
  const both = ['reset \\_ -> let _ = all_of [x, 2, x]: []', 'reset \\_ -> [either_of x 1, either_of 2 x]', 'reset \\_ -> let y = shift (\\k -> k (k x)): y + 1',
    'reset \\_ -> [give x, reset (\\_ -> give (x + 1) + 1)]', 'reset \\_ -> later_uses x', 'reset \\_ -> 1 + (if x == 1 | shift (\\k -> k (k 1)) | x)',
    'attempt (\\_ -> 1 + shift (\\k -> [k x, k 2])) (\\w -> w)', '(reset (\\_ -> let y = shift (\\k -> k): [y, x])) 7', 'reset (\\_ -> x + 1)',
    'reset \\_ -> (\\f -> f 1 + f 2) (\\n -> shift \\k -> k (n + x))', 'reset \\_ -> (give x == 0 and give 1 == 0) or give 2', 'reset \\_ -> let _ = all_of x: []']
  t(both.map(_ => '#t').join('\n'), `def give x = shift \\k -> cons x (k 0)
def all_of xs = if empty xs | 0 | (let _ = give (head xs): all_of (tail xs))
def either_of a b = shift \\k -> [k a, k b]
def later_uses x:
  def f n = g n + 1
  def m = give x
  def g n = n + m
  f 1
def all f = map (\\x -> attempt (\\_ -> f x) (\\w -> ["failed", w])) [1, 4, [1, 2], "s"]
${both.map((b, i) => `def a${i} x = ${b}\ndef b${i} = phagy (\\x -> ${b})\nshow (all a${i}) == show (all b${i})`).join('\n')}`, partly)
}
is('an unknown that is there twice is one parameter', left('def f n k a b = if n == 0 | k + a + b | f (n - 1) k a b\nphagy (\\n x -> f n 1 x x)').match(/%define %f0 ((\(%λ \(%\d+\) )+)/)?.[1].match(/λ/g).length, 2)
{ // a long program is compiled to the end, in code that grows with it
  const demo = readFileSync('phagy/demo.hypha', 'utf8').split('interpret factorial 5')[0].replace('"../hypha', '"hypha').replace('"phagy.', '"phagy/phagy.')
  const size = n => { writeFileSync('_t.hypha', demo + `def long = [["set", "r", "n"], ${Array(n).fill('["set", "n", ["+", "n", 3]], ["while", ["<", 0, "n"], body]').join(', ')}]\nphagy (interpret long)\n`); return node('gen/hypha.vau', '--rewrite', '_t.hypha').split('\n').at(-1) }
  is('a long program', /run|step|value|look/.test(size(16)) || size(16).length > 3 * size(6).length, false)
}
p('((%λ (%1) ((%λ () (%define %2 (%λ (%3) (%if (empty %3) (%list) ((cons ((+ 1) (head %3))) (%2 ((%runtime tail) %3)))))) (%2 %1)))) (%list 1 2))', 'def tail x = x\nphagy (\\xs -> map (+ 1) xs) [1, 2]')   // names mean what they did
t('_t.hypha:5: fact means something else here', 'def fact n = if n == 0 | 1 | n * fact (n - 1)\ndef h n = fact n\ndef g fact = phagy (h fact)', partly)
t('_t.hypha:3: phagy: an operative would have to be code', 'phagy (ϝ x e -> x)', partly)
// regexes, as automata on bytes
writeFileSync('_t.hypha', `use "digamma/text.hypha"
use "regex/regex.hypha"
use "regex/bytes.hypha"
keywords "phagy/phagy.hypha"
def word = either [["in", 97, 123], ["in", 48, 58], character 95]
def email = seq [group 1 (some_of word), character 64, group 2 (seq [some_of word, some_of (seq [character 46, some_of word])])]
def find_email = phagy (\\t i -> matcher bytes all_forms false (find (group 0 email)) (no_groups 3) i t)
def has_email = phagy (\\t i -> matcher bytes all_forms true (find email) (no_groups 3) i t)
def ab = either [character 97, character 98]
def lazily = phagy (\\t i -> matcher bytes all_forms false (seq [group 0 (many ab), group 1 ["*?", ab], group 2 (maybe (character 98)), character 99]) (no_groups 3) i t)
def after_a r = find (seq [many ab, character 97, r])
def ten r = seq [r, r, r, r, r, r, r, r, r, r]
def few = phagy (\\t i -> automaton bytes all_forms true (after_a (seq [ab, ab])) (no_groups 0) i t)
def many_states = seq [group 0 (after_a (ten ab)), group 1 (maybe (character 99))]
def too_many = phagy (\\t i -> automaton bytes all_forms false many_states (no_groups 2) i t)
def told xs = if empty xs | "" | join [(if xs.head == false | "-" | show_number xs.head), " ", told xs.tail]
def tell m = print (if m == false | "no" | told m)
def main _:
  tell (find_email "to: me@host.org, a@b" 0)
  tell (find_email "to: me@host.org, a@b" 6)
  print (if has_email "a@b" 0 == false | "no" | "yes")
  tell (lazily "abbc" 0)
  print (if few "cbabb" 0 == false | "no" | "yes")
  print (if few "cbbab" 0 == false | "no" | "yes")
  tell (too_many "cabbbbbbbbbbbc" 0)
  tell (too_many "cabbbbbbbbbc" 0)
`)
for (const kind of ['wasm', 'js']) {
  writeFileSync('_program.mjs', spawnSync('node', ['digamma/digamma.mjs', 'gen/hypha.vau', '--' + kind, '_t.hypha']).stdout)
  is(`regexes as ${kind}`, spawnSync('node', ['digamma/digamma.mjs'], { env: { ...process.env, DIGAMMA: process.cwd() + '/_program.mjs' }, encoding: 'utf8' }).stdout, '4 15 4 6 7 15 \nno\nno\n0 3 3 3 3 3 \nyes\nno\n0 12 12 12 \nno\n')
}
rmSync('_program.mjs')
// phageskein: functions of ϝ, here a small reader's
const start = readFileSync('hypha/start.vau', 'utf8')
const skein = src => { writeFileSync('gen/_t.vau', `${start}\n(define language (start language))\n(define load (eval 'values_of runtime))\n(define skein (load "phagy/phageskein.hypha"))\n${src}\n`); const r = node('gen/_t.vau').trimEnd(); rmSync('gen/_t.vau'); return r }
is('compiled', skein(`(print (show (list (pair? (closure (eval 'groups language))) (pair? (closure (eval 'filter language))))))
(define d (load "hypha/prelude.hypha"))
(print (show (reset (+ 1 (car (((eval 'map d) (λ (x) (shift k (k (k x))))) '(1)))))))`), '(#t #t)\n3')
is('shift past compiled code', skein(`(define of (λ (x) (eval x language)))
(put (of 'hypha) 'odd (λ (s) (λ (ts) (shift k ts))))
(print (show (((of 'expression) ((((of 'new_scope) (of 'hypha)) runtime) "x")) (cdr (cdr (car (((of 'parse) "odd") (of 'plain_table))))))))`), '()')
is('phageskein', skein(`(define more-of (λ (x k) (cond ((null? x) (k 0)) (else (let (((a . b) x)) (k (+ a 1)))))))
(define f (λ (x) (or (more-of x (λ (n) (and (< n 3) n))) 9)))
(define g ((eval 'phageskein skein) f))
(print (show (list (map f '(() (1) (5))) (map g '(() (1) (5))) (((eval 'phageskein skein) car) '(4)))))
(define blank? (λ (c) (equal? c " ")))
(define past (λ (t i) (if (blank? (char t i)) (past t (+ i 1)) i)))
(define word (λ (t i j) (if (or (blank? (char t j)) (equal? (char t j) "")) (cons (substring t i j) (words t j)) (word t i (+ j 1)))))
(define words (λ (t i) (let ((j (past t i))) (if (equal? (char t j) "") () (word t j j)))))
(define left ((eval 'left_of skein) ((eval 'place_for skein) (here))))
(print (show (left 'blank?)))
(define before (words " a bc  d" 0))
(define _ (map (λ (x) (put (here) x (eval (left x) (here)))) '(past word words)))
(print (show (cons (equal? before (words " a bc  d" 0)) before)))`), `((0 2 9) (0 2 9) 4)\n(λ (%1) (equal? %1 " "))\n(#t "a" "bc" "d")`)
t('((* 2) 10)', 'def twice = operative \\xs e -> [symbol "*", 2, eval (head xs) e]\n[[symbol "*", 2], reset (\\_ -> 1 + shift \\k -> k (k 8))]')

// U≡: what must be accepted, and what must not
const m = (want, src) => t(want, src, 'use "U≡/U≡.hypha"\n')
const no = why => `_t.hypha:2: ${why}`
is('U≡ demo', node('gen/hypha.vau', 'U≡/demo.hypha').split('\n').join('|'), '"λ x0 → λ x1 → x1 : (x0 : U 0) → x0 → x0"|"3 : ℕ"|"5 : ℕ"|"λ x0 → refl : (x0 : ℕ) → plus x0 0 ≡ x0"|"9 : ℕ"|"λ x0 → suc (suc x0) : ℕ → ℕ"|"λ x0 → suc (ackermann 1 x0) : ℕ → ℕ"')
const plus = 'def plus:\n  ℕ → ℕ → ℕ\n  | 0 n = n\n  | (suc m) n = suc (plus m n)\n'
m('"4 : ℕ"', plus + 'plus 2 2'); m('"refl : 4 ≡ 4"', plus + 'def p : plus 2 2 ≡ 4 = refl 4\np'); m('_t.hypha:6: expected 4 ≡ 5, got 4 ≡ 4', plus + 'def p : plus 2 2 ≡ 5 = refl 4')
m('"U 1 : U 2"', 'U 1'); m(no('expected U 0, got U 1'), 'def t : U 0 = U 0'); m('"(x0 : U 0) → x0 → x0 : U 1"', 'Π (A : U 0) → A → A')
m(no('expected ℕ, got U 0'), 'suc ℕ'); m(no('not a function: this has type ℕ'), '3 4'); m(no('not a type: this has type ℕ'), 'λ (x : 3) → x')
m(no('fruit: unbound y'), 'λ (x : ℕ) → y'); m(no('untyped expression'), 'suc [1]'); m(no('expected (x : A) →'), 'λ x → x')
m('"5 : ℕ"', 'def k : Π (A : U 0) → A → ℕ → A = λ (A : U 0) → λ (x : A) → λ (A : ℕ) → x\nk ℕ 5 6')            // shadowing a type's name
m('"refl : (λ x0 → suc x0) ≡ (λ x0 → suc x0)"', 'def eta : Π (f : ℕ → ℕ) → f ≡ (λ (x : ℕ) → f x) = λ (f : ℕ → ℕ) → refl f\neta suc')
const wrong = src => { writeFileSync('_t.hypha', 'use "U≡/U≡.hypha"\n' + src + '\n'); is(src, /expected .*, got /.test(node('gen/hypha.vau', '_t.hypha')), true) }
const j = n => `coe (⟨ i ⟩ ℕ → P (e @ i)) 0 1 (λ (_ : ℕ) → ${n})`                                    // stuck, but it keeps what it is stuck on
wrong(`def bad : Π (P : ℕ → U 0) (a b : ℕ) (e : a ≡ b) (x y : P a) → ${j('x')} ≡ ${j('y')} = λ (P : ℕ → U 0) (a b : ℕ) (e : a ≡ b) (x y : P a) → refl (${j('x')})`)
wrong('def bad : Π (a : ℕ) → Π (b : ℕ) → a ≡ b = λ (a : ℕ) → λ (b : ℕ) → refl a')
wrong(plus + 'def bad : Π (n : ℕ) → plus n 0 ≡ n = λ (n : ℕ) → refl n')
wrong('def bad : Π (A : U 0) → Π (B : U 0) → A → B = λ (A : U 0) → λ (B : U 0) → λ (x : A) → x')
wrong('def bad : Π (n : ℕ) → n ≡ suc n = λ (n : ℕ) → refl n')
wrong('def bad : (λ (x : ℕ) → x) ≡ (λ (x : ℕ) → suc x) = refl (λ (x : ℕ) → x)')

// recursion: what covers everything and terminates, and what doesn't
const d = (type, ...cases) => `def f:\n  ${type}\n` + cases.map(c => `  | ${c}\n`).join('')
m('"13 : ℕ"', plus + d('ℕ → ℕ', '0 = 0', '1 = 1', '(suc (suc n)) = plus (f (suc n)) (f n)') + 'f 7')      // fibonacci
m('"λ x0 → λ x1 → f x0 x1 : ℕ → ℕ → ℕ"', d('ℕ → ℕ → ℕ', '0 n = n', '(suc m) n = f n m') + 'f')          // swaps, but shrinks
m('"λ x0 → x0 (λ x1 → x1) : ((ℕ → ℕ) → ℕ) → ℕ"', 'λ (g : (ℕ → ℕ) → ℕ) → g (λ (x : ℕ) → (λ (y : ℕ) → y) x)')
m('"λ x0 → λ x1 → x0 x1 : (ℕ → ℕ) → ℕ → ℕ"', 'λ (g : ℕ → ℕ) → g')
m('"λ x0 → λ x1 → x1 : (x0 : U 0) → x0 → x0"', 'λ (A : U 0) → λ (x : A) → (λ (y : A) → y) x')
const ends = (want, src) => { writeFileSync('_t.hypha', 'use "U≡/U≡.hypha"\n' + src + '\n'); is(src, node('gen/hypha.vau', '_t.hypha').replace(/:\d+: /, ': '), '_t.hypha: ' + want) }
ends('f might not terminate', d('ℕ → ℕ', 'n = f n')); ends('f might not terminate', d('ℕ → ℕ', '0 = 0', '(suc n) = f (suc n)'))
ends('f might not terminate', d('ℕ → ℕ → ℕ', '0 n = n', 'm n = f n m')); ends('f might not terminate', d('Π (n : ℕ) → n ≡ suc n', 'n = f n'))
ends('f might not terminate', d('ℕ → ℕ → ℕ', '0 n = n', '(suc m) 0 = 0', '(suc m) (suc n) = f (suc m) (suc n)'))
ends('f might not terminate', 'def ap : (ℕ → ℕ) → ℕ → ℕ = λ (g : ℕ → ℕ) (n : ℕ) → g n\n' + d('ℕ → ℕ', '0 = 0', '(suc n) = ap f n'))
ends("f doesn't cover every case", d('ℕ → ℕ', '0 = 0')); ends("f doesn't cover every case", d('ℕ → ℕ → ℕ', '0 n = n', '(suc m) 0 = m', '(suc m) (suc (suc n)) = n'))
m('"4 : ℕ"', d('ℕ → ℕ', '0 = 0', 'n.suc = n') + '4.f.suc'); ends('expected ℕ, got U 0', d('ℕ → ℕ', 'n = ℕ')); ends('not a pattern for U 0', d('U 0 → ℕ', '0 = 0')); ends('every case needs the same number of patterns', d('ℕ → ℕ → ℕ', '0 n = n', '(suc m) = suc'))
wrong(d('Π (n : ℕ) → n ≡ 0', '0 = refl 0', '(suc n) = refl 0'))
// what stands before the colon is there in every case, and is no pattern
m('"3 : ℕ"|"λ x0 → λ x1 → λ x2 → x1 : (x0 : U 0) → x0 → ℕ → x0"'.replace('|', '\n'), 'def add (n : ℕ) : ℕ → ℕ\n  | 0 = n\n  | (suc m) = suc (add n m)\nadd 2 1\ndef k (A : U 0) (x : A) : ℕ → A = λ (_ : ℕ) → x\nk')
m('"λ x0 → λ x1 → add (suc x0) x1 : ℕ → ℕ → ℕ"', 'def add (n : ℕ) : ℕ → ℕ\n  | 0 = n\n  | (suc m) = add (suc n) m\nλ (m n : ℕ) → add (suc m) n')     // it can change
ends('too many patterns for ℕ', 'def f (n : ℕ) : ℕ\n  | 0 = 0\n  | (suc m) = 0'); ends('f might not terminate', 'def f (n : ℕ) : ℕ → ℕ\n  | 0 = 0\n  | (suc m) = f m (suc m)')
ends('expected def x : A = a', 'def x'); ends('expected def x : A = a', 'def x : ℕ'); ends('expected U 0, got U 1', 'def f (A : U 0) : U 0 = U 0')

// paths and quotients
is('paths', node('gen/hypha.vau', 'U≡/paths.hypha'), '"5 : ℕ"')
m('"λ x0 → λ x1 → λ x2 → λ x3 → λ x4 → refl : (x0 : ℕ) → (x1 : ℕ) → (x2 : ℕ) → (x0 ≡ x1) → (x2 ≡ x1) → suc x0 ≡ suc x2"', 'λ (a b c : ℕ) (p : a ≡ b) (q : c ≡ b) → under suc (p ∙ ~ q)')
ends('expected b ≡ d, got c ≡ d', 'λ (a b c d : ℕ) (p : a ≡ b) (q : c ≡ d) → p ∙ q'); ends('not a path: this has type ℕ', '3 ∙ refl 3'); ends('not a function: this has type ℕ', 'under 3 (refl 3)')
ends('expected ℕ ≡ ℕ, got ℕ ≡ ℕ', 'under (λ (A : U 1) → A) (refl ℕ)'); ends('expected 0, 1 or a variable from ⟨ i ⟩', 'refl 0 @ ~ 3')
ends('f might not terminate', d('Π (n : ℕ) → n ≡ suc n', 'n = f n ∙ ~ (f n) ∙ f n')); ends('f might not terminate', d('Π (n : ℕ) → n ≡ suc n', 'n = under (λ (m : ℕ) → m) (f n)'))
ends('f might not terminate', d('Π (n : ℕ) → suc n ≡ n', 'n = ~ (~ (f n))')); ends('expected a ≡ b, got b ≡ a', 'def p (a b : ℕ) (p : a ≡ b) : a ≡ b = ~ p')
m('"λ x0 → λ x1 → refl : (x0 : ℕ → U 0) → (x1 : (x1 : ℕ) → x0 x1) → x1 0 ≡ x1 0"', 'λ (P : ℕ → U 0) (f : Π (n : ℕ) → P n) → under f (refl 0)')
const pairs = 'data Pair:\n  U 0\n  | pair : ℕ → ℕ → Pair\n  | swap : Π (m n : ℕ) → pair m n ≡ pair n m\n'
const first = (...cases) => pairs + 'def first:\n  Pair → ℕ\n  | (pair m n) = m\n' + cases.map(c => `  | ${c}\n`).join('')
ends('expected m ≡ n, got m ≡ m', first('(swap m n) = refl m')); ends("first doesn't cover every case", first())
ends('first might not terminate', first('(swap m n) = ⟨ i ⟩ first (swap m n @ i)'))                 // respecting swap because it respects swap
ends('first might not terminate', pairs + 'def ap:\n  Π (f : Pair → ℕ) (m n : ℕ) → f (pair m n) ≡ f (pair n m)\n  λ (f : Pair → ℕ) (m n : ℕ) → ⟨ i ⟩ f (swap m n @ i)\n' + first('(swap m n) = ap first m n').slice(pairs.length))
ends("a constructor can't take functions from its own data type", 'data Bad:\n  U 0\n  | bad : (Bad → ℕ) → Bad'); ends('big is too big for U 0', 'data Big:\n  U 0\n  | big : U 0 → Big')
ends('expected 0 ≡ 1, got 0 ≡ 0', 'def x : 0 ≡ 1 = ⟨ i ⟩ 0'); ends('expected ℕ → ℕ, got ℕ', 'coe (⟨ i ⟩ ℕ → ℕ) 0 1 3'); ends('not a path: this has type ℕ', '2 @ 0')
const vec = 'data Vec (A : U 0):\n  ℕ → U 0\n  | nil : Vec A 0\n  | cons : Π (n : ℕ) → A → Vec A n → Vec A (suc n)\n'
m('"2 : ℕ"', vec + 'def len:\n  Π (n : ℕ) → Vec ℕ n → ℕ\n  | _ nil = 0\n  | _ (cons n x xs) = suc (len n xs)\nlen 2 (cons ℕ 1 7 (cons ℕ 0 8 (nil ℕ)))')
// a constructor's parameters can come from the type that is expected
const three = `"cons ℕ 1 7 (cons ℕ 0 8 (nil ℕ)) : Vec ℕ 2"`
m(three, vec + 'def v : Vec ℕ 2 = cons 1 7 (cons 0 8 nil)\nv'); m(three, vec + 'def v : Vec ℕ 2 = cons ℕ 1 7 (cons 0 8 (nil ℕ))\nv'); m(three, vec + 'cons ℕ 1 7 (cons 0 8 nil)')
m('"(x0 : U 0) → Vec x0 0 : U 1"', vec + 'Π (A : U 0) → Vec A 0'); m('"λ x0 → nil x0 : (x0 : U 0) → Vec x0 0"', vec + 'nil')
m('_t.hypha:6: expected Vec ℕ 1, got Vec ℕ 0', vec + 'def v : Vec ℕ 1 = nil'); m('_t.hypha:6: expected ℕ, got U 0', vec + 'def v : Vec ℕ 1 = cons 0 ℕ nil'); m('_t.hypha:6: expected U 0, got ℕ', vec + 'cons 0 7 nil')

const ty = 'infixr ⇒\ndata Ty:\n  U 0\n  | 𝔹 : Ty\n  | ⇒ : Ty → Ty → Ty\n'                      // an infix constructor
m('"(𝔹 ⇒ 𝔹) ⇒ (𝔹 ⇒ 𝔹) : Ty"', ty + '(𝔹 ⇒ 𝔹) ⇒ 𝔹 ⇒ 𝔹'); m('"𝔹 ⇒ 𝔹 : Ty"', ty + d('Ty → Ty', '𝔹 = 𝔹', '(A ⇒ 𝔹) = A', '(A ⇒ B ⇒ C) = B ⇒ C') + 'f (𝔹 ⇒ 𝔹 ⇒ 𝔹)')

// what a constructor's type says about earlier patterns
const same = 'data Same:\n  ℕ → ℕ → U 0\n  | same : Π (n : ℕ) → Same n n\ndata Next (n : ℕ):\n  ℕ → U 0\n  | next : Next n (suc n)\n'
m('"3 : ℕ"', same + d('Π (m n : ℕ) → Same m n → ℕ', '_ _ (same k) = k') + 'f 3 3 (same 3)')
m('"λ x0 → λ x1 → λ x2 → refl : (x0 : ℕ) → (x1 : ℕ) → Same x0 x1 → x0 ≡ x1"', same + d('Π (m n : ℕ) → Same m n → m ≡ n', '_ _ (same k) = refl k') + 'f')
ends('this pattern is for n, not suc _', same + d('Π (n : ℕ) → Same n (suc n) → ℕ', '_ (same n) = n'))
ends('this pattern is for suc n, not n', same + d('Π (n : ℕ) → Next n n → ℕ', 'n next = n'))
ends('not a pattern for Next 0 1', same + d('Next 0 1 → ℕ', '(same n) = n')); ends('this constructor needs more patterns', d('ℕ → ℕ', 'suc = 0')); ends('too many patterns for ℕ', d('ℕ → ℕ', '(suc m n) = 0'))

// normalization inside U≡: the proof, and versions of it that must fail
const nbe = readFileSync('U≡/nbe.hypha', 'utf8')
is('nbe', node('gen/hypha.vau', 'U≡/nbe.hypha').split('\n').slice(1).join(), '"n_tt : NF 𝔹","n_ff : NF 𝔹"')
const broken = (a, b, why) => {
  if (!nbe.includes(a)) throw Error(a)
  writeFileSync('U≡/_n.hypha', nbe.replace(a, b)); is(`nbe with ${b}`, node('gen/hypha.vau', 'U≡/_n.hypha').includes(why), true); rmSync('U≡/_n.hypha')
}
broken('| n_tt = tt', '| n_tt = ff', 'expected ff ≡ tt, got tt ≡ tt')
broken('0 (~ i) (eval A x)', '0 (~ i) (eval B y)', 'expected P A x, got P B y')
broken('⟨ i ⟩ n_k1 A B (stability A x @ i)', 'stability (B ⇒ A) (n_k1 A B x)', 'stability might not terminate')
broken('  | (nf n e) = e', '  | (nf n e) = refl t', 'expected embed A n ≡ t, got t ≡ t')

// U□: code as a value, and repr
is('U□ demo', node('gen/hypha.vau', 'U□/demo.hypha').split('\n').join('|'), ['6 : ℕ', '6402373705728000 : ℕ', 'box (λ x0 → times x0 (times x0 (times x0 1))) : □ (ℕ → ℕ)', '8000 : ℕ',
  'box (λ x0 → plus (plus (times 1 x0) (times x0 1)) 0) : □ (ℕ → ℕ)', '75 : ℕ', 'box (times 2 3) : □ ℕ'].map(x => `"${x}"`).join('|'))
const l = (want, src) => { writeFileSync('_t.hypha', 'use "U□/same.hypha"\nuse "U⇓/U⇓.hypha"\n' + plus + src + '\n'); is(src, node('gen/hypha.vau', '_t.hypha').replace(/^_t.hypha:\d+: /m, '').split('\n').join('|'), want) }
l("n is not code, so box can't use it", 'def f : ℕ → □ ℕ = λ (n : ℕ) → box n'); l('not code: this has type ℕ', '$ 3')
l("$ can't use a variable of the code around it", 'def g : ℕ → □ ℕ = λ (n : ℕ) → box 0\nbox (λ (x : ℕ) → $ (g x))')
l('expected box (plus 1 1) ≡ box 2, got box 2 ≡ box 2', 'def p : box (plus 1 1) ≡ box 2 = refl (box 2)'); l('"refl : 2 ≡ 2"', 'def p : $ (box (plus 1 1)) ≡ 2 = refl 2\np')
l("f doesn't cover every case", d('□ ℕ → ℕ', '(box (plus a b)) = 0')); l('"2 : ℕ"|"λ x0 → $ x0 : □ ℕ → ℕ"', d('□ ℕ → ℕ', '(box e) = $ e') + 'f (box (plus 1 1))\nf')
l('f might not terminate', d('□ ℕ → ℕ', 'c = f (box ($ c))')); l('f might not terminate', d('ℕ → ℕ', '0 = 0', '(suc n) = $ (box (f 0))'))
l('"box (λ x0 → λ x1 → plus x0 x1) : □ (ℕ → ℕ → ℕ)"', 'def c : □ (ℕ → ℕ → ℕ) = box (λ (x y : ℕ) → plus x y)\nbox (λ (y : ℕ) → $ c y)')          // no capture
l('"box 1 : □ ℕ"|"box 0 : □ ℕ"', d('□ (ℕ → ℕ) → □ ℕ', '(box (λ (x : ℕ) → plus x x)) = box 1', 'c = box 0') + 'f (box (λ (y : ℕ) → plus y y))\nf (box (λ (y : ℕ) → plus y 0))')
l('fruit: unbound x', d('□ (ℕ → ℕ) → □ ℕ', '(box (λ (x : ℕ) → plus a b)) = box (plus x 0)', 'c = box 0'))
l('expected (x0 : □ ℕ) → f x0 ≡ 1, got □ ℕ → 1 ≡ 1', d('□ ℕ → ℕ', '(box zero) = 0', 'c = 1') + 'def p : Π (c : □ ℕ) → f c ≡ 1 = λ (c : □ ℕ) → refl 1')       // it isn't known not to be zero
l('"box 3 : □ ℕ"', 'infixl ⊕\ndef ⊕:\n  ℕ → ℕ → ℕ\n  | m n = plus m n\n' + d('□ ℕ → □ ℕ', '(box (a ⊕ 0 ⊕ b)) = a', 'c = c') + 'f (box (3 ⊕ 0 ⊕ 5))')                                 // patterns are read like any code
l('expected ℕ, got U 0', d('□ ℕ → ℕ', '(box (plus ℕ a)) = 0', 'c = 0')); l('expected ℕ, got □ ℕ', d('□ ℕ → ℕ', '(box (plus a a)) = 0', 'c = 0'))                                                 // a hole is only for one thing
l("can't tell the type of a variable in this pattern", d('□ (0 ≡ 0) → ℕ', '(box (refl a)) = 0', 'c = 1'))
l('"box (λ x0 → λ x1 → plus x1 x0) : □ (ℕ → ℕ → ℕ)"', 'def tw : □ (ℕ → ℕ → ℕ) → □ (ℕ → ℕ → ℕ) = λ (c : □ (ℕ → ℕ → ℕ)) → box (λ (x y : ℕ) → $ c y x)\ntw (tw (tw (box (λ (x y : ℕ) → plus x y))))')
l('"λ x0 → 1 : □ ℕ → ℕ"|"λ x0 → 0 : □ ℕ → ℕ"|"λ x0 → f x0 : □ ℕ → ℕ"', d('□ ℕ → ℕ', '(box (plus a 0)) = 1', 'c = 0') + 'λ (d : □ ℕ) → f (box (plus ($ d) 0))\nλ (d : □ ℕ) → f (box (suc ($ d)))\nλ (d : □ ℕ) → f (box ($ d))')
l('"box 7 : □ ℕ"', vec + d('Π (n : ℕ) → □ (Vec ℕ n) → □ ℕ', 'n (box (cons ℕ m x xs)) = x', 'n c = box 0') + 'f 1 (box (cons ℕ 0 7 (nil ℕ)))')
l('"box (λ x0 → x0) : □ (ℕ → ℕ)"', 'def id : Π (A : □ (U 0)) → □ ($ A → $ A) = λ (A : □ (U 0)) → box (λ (x : $ A) → x)\nid (box ℕ)')
l('"0 : ℕ"|"2 : ℕ"', 'repr plus (λ (m n) 0)\nrun (plus 1 1)\nplus 1 1'); l('expected 2 ≡ 0, got 0 ≡ 0', 'repr plus (λ (m n) 0)\ndef p : plus 1 1 ≡ 0 = refl 0')
const bit = 'data Bit:\n  U 0\n  | o : Bit\n  | i : Bit\n', reprs = 'repr o false\nrepr i true\n', flip = 'def flip:\n  Bit → Bit\n  | o = i\n  | i = o\n'
l('"i : Bit"', bit + flip + 'run (flip o)'); l('"#t : Bit"', bit + reprs + 'repr Bit (λ (b) (if b | i | o))\n' + flip + 'run (flip o)')
l('repr Bit is missing, to take #f apart', bit + reprs + flip + 'run (flip o)'); l('"i : Bit"|"#t : Bit"', bit + flip + 'run (flip o)\n' + reprs + 'repr Bit (λ (b) (if b | i | o))\nrun (flip o)')   // from there on
{ // definitions of a file that knows nothing of U□ run too
  const l2 = (want, src) => { writeFileSync('_t.hypha', 'use "U□/same.hypha"\nuse "U⇓/U⇓.hypha"\nuse "U≡/paths.hypha"\n' + src + '\n'); is(src, node('gen/hypha.vau', '_t.hypha').split('\n').join('|'), want) }
  l2('"5 : ℕ"|"5 : ℕ"|"pair 2 3 : Pair"', 'run (plus 2 3)\nrun (total (pair 2 3))\nrun (pair 2 3)'); l2('"7 : ℕ"|"5 : ℕ"', 'repr plus (λ (m n) 7)\nrun (total (pair 2 3))\ntotal (pair 2 3)')
}
l("box can't use i", 'def p : box (refl 0 @ 0) ≡ box (refl 0 @ 1) = ⟨ i ⟩ box (refl 0 @ i)')                                     // or 0 ≡ 1: they are different code
l("box can't use i", '⟨ i ⟩ box ($ (box (refl 0 @ i)))')
l('only a name can stand for code in a pattern, not $', d('□ ℕ → □ ℕ → □ ℕ', 'c (box (suc ($ c))) = c', 'c b = b'))
l("can't tell the type of a variable in this pattern", d('□ (U 0) → ℕ', '(box (a ≡ b)) = $ a', 'c = 0')); l('"3 : ℕ"', d('□ (U 0) → ℕ', '(box (0 ≡ a)) = $ a', 'c = 0') + 'f (box (0 ≡ 3))')
l("can't tell the type of a variable in this pattern", d('□ (U 0) → ℕ', '(box (_ ≡ _)) = 1', 'c = 0'))
// code inside code
l('"box (box 0) : □ (□ ℕ)"|"box 0 : □ ℕ"', 'box (box 0)\n$ (box (box 0))'); l('"λ x0 → box (box (suc ($ x0))) : □ ℕ → □ (□ ℕ)"', 'λ (c : □ ℕ) → box (box (suc ($ c)))')
l("n is not code, so box can't use it", 'λ (n : ℕ) → box (box n)'); l("x is not code, so box can't use it", 'box (λ (x : ℕ) → box x)')
l("$ can't use a variable of the code around it", 'box (λ (c : □ ℕ) → box ($ c))'); l("box can't use i", '⟨ i ⟩ box (box (refl 0 @ i))')
l('"box 2 : □ ℕ"|"box 0 : □ ℕ"', 'def g : □ ℕ → ℕ = λ (c : □ ℕ) → 0\n' + d('□ ℕ → □ ℕ', '(box (g (box (suc a)))) = a', 'c = box 0') + 'f (box (g (box 3)))\nf (box (g (box 0)))')
l('f might not terminate', d('ℕ → ℕ', '0 = 0', '(suc n) = $ ($ (box (box (f 0))))'))
l("box can't use i", '⟨ i ⟩ ⟨ j ⟩ box (refl 0 @ i)'); l('"refl : box (λ x0 → x0) ≡ box (λ x0 → x0)"', '⟨ i ⟩ box (λ (x : ℕ) → x)')
l("box can't use i", 'use "U÷/U÷.hypha"\ndef right:\n  Π (n : ℕ) → plus n 0 ≡ n\n  | 0 = refl 0\n  | (suc n) = ⟨ i ⟩ suc (right n @ i)\ndef p : (λ (n : ℕ) → plus n 0) ≡ (λ (n : ℕ) → n) = ⟨ i ⟩ λ (n : ℕ) → right n @ i\n'
  + '⟨ i ⟩ box (since (irr 0) (λ (m : ℕ) → $ (coe (⟨ j ⟩ □ ((p @ j) ≡ (p @ j))) 0 i (box (refl (λ (n : ℕ) → plus n 0))))))')          // i is only in a type that since writes down
l('"λ x0 → λ x1 → λ x2 → refl : (x0 : □ ℕ) → (x1 : □ ℕ) → (x0 ≡ x1) → box (suc ($ x0)) ≡ box (suc ($ x1))"', 'def c : Π (a b : □ ℕ) → a ≡ b → box (suc ($ a)) ≡ box (suc ($ b)) = λ (a b : □ ℕ) (p : a ≡ b) → ⟨ i ⟩ box (suc ($ (p @ i)))\nc')
l('"some (box 2 ≡ box 2) refl : Maybe (box 2 ≡ box 2)"|"none (box 2 ≡ box (plus 1 1)) : Maybe (box 2 ≡ box (plus 1 1))"', 'same (box 2) (box 2)\nsame (box 2) (box (plus 1 1))')
l('"some (box (λ x0 → x0) ≡ box (λ x0 → x0)) refl : Maybe (box (λ x0 → x0) ≡ box (λ x0 → x0))"', 'same (box (λ (x : ℕ) → x)) (box (λ (y : ℕ) → y))')
const is_same = 'def is:\n  Π (P : U 0) → Maybe P → ℕ\n  | P none = 0\n  | P (some p) = 1\ndef g : □ ℕ → □ ℕ → ℕ = λ (c d : □ ℕ) → is (c ≡ d) (same c d)\n'
l('"0 : ℕ"|"1 : ℕ"|"λ x0 → 1 : □ ℕ → ℕ"', is_same + 'g (box 1) (box 2)\nrun (g (box 1) (box 1))\nλ (c : □ ℕ) → g (box (suc ($ c))) (box (suc ($ c)))')
is('unknown code may be the same', /expected .*same_code.* ≡ 0, got/.test((writeFileSync('_t.hypha', 'use "U□/same.hypha"\nuse "U⇓/U⇓.hypha"\n' + is_same + 'def p : Π (c d : □ ℕ) → g c d ≡ 0 = λ (c d : □ ℕ) → refl 0\n'), node('gen/hypha.vau', '_t.hypha'))), true)
l('expected □ ℕ, got □ (U 0)', 'same (box 2) (box ℕ)'); l('not code: this has type ℕ', 'same 2 2'); l('expected U 0, got U 1', 'same (box ℕ) (box ℕ)')
l('expected ℕ, got U 0', 'data Sly:\n  U 0\n  | some : ℕ → Sly\nsame (box 2) (box 2)')                                                    // some and none can be anything, and are checked
const list = 'data List (A : U 0):\n  U 0\n  | nil : List A\n  | cons : A → List A → List A\n', len = 'def len:\n  Π (A : U 0) → List A → ℕ\n  | A nil = 0\n  | A (cons x xs) = suc (len A xs)\ndef l : List ℕ = cons ℕ 5 (cons ℕ 6 (nil ℕ))\nrun l\nrun (len ℕ l)'
l('"cons 5 (cons 6 nil) : List ℕ"|"2 : ℕ"', list + len)
l('"(5 6) : List ℕ"|"2 : ℕ"', list + 'repr nil []\nrepr cons (λ (x xs) (cons x xs))\nrepr List (λ (xs) (if empty xs | nil | cons (head xs) (tail xs)))\n' + len)
l('"pair 2 1 : Pair"|"4 : ℕ"', pairs + 'run (swap 1 2 @ 1)\nrun (coe (⟨ i ⟩ ℕ) 0 1 4)'); l('repr is for what is defined at the top', 'λ (c : □ ℕ) → repr c 0'); l('fruit: unbound nope', 'repr plus (λ (x) (x + nope))')
// each theory by itself, over UΠ
const only = (f, want, src) => { writeFileSync('_t.hypha', `use "${f}"\n` + plus + src + '\n'); is(`${f}: ${src}`, node('gen/hypha.vau', '_t.hypha').split('\n').join('|'), want) }
const id = 'data Id (a : ℕ):\n  ℕ → U 0\n  | yes : Id a a\ndef cong:\n  Π (a b : ℕ) → Id a b → Id (suc a) (suc b)\n  | a _ yes = yes (suc a)\n'
only('UΠ/UΠ.hypha', '"λ x0 → zero_right x0 : (x0 : ℕ) → Id (plus x0 0) x0"', id + 'def zero_right:\n  Π (n : ℕ) → Id (plus n 0) n\n  | 0 = yes 0\n  | (suc n) = cong (plus n 0) n (zero_right n)\nzero_right')
only('U□/U□.hypha', '"box (λ x0 → plus x0 (plus x0 1)) : □ (ℕ → ℕ)"', 'def times:\n  ℕ → □ (ℕ → ℕ)\n  | 0 = box (λ (x : ℕ) → 1)\n  | (suc n) = box (λ (x : ℕ) → plus x ($ (times n) x))\ntimes 2')
only('U□/U□.hypha', '_t.hypha:6: fruit: unbound ≡', 'def p : □ ℕ ≡ □ ℕ = 0'); only('U□/U□.hypha', '_t.hypha:6: fruit: unbound run', 'run 0')
is('U÷ demo', node('gen/hypha.vau', 'U÷/demo.hypha').split('\n').join('|'), '"fin 3 0 irr : Fin 3"|"fin 4 1 irr : Fin 4"')
const empty = 'data Empty:\n  U 0\n', bad = (type, how) => `def bad:\n  ${type}\n  ${how}`
only('U÷/U÷.hypha', '_t.hypha:8: since is only for what is irrelevant itself, not ℕ', bad('÷ ℕ → ℕ', 'λ (p : ÷ ℕ) → since p (λ (n : ℕ) → n)'))
only('U÷/U÷.hypha', '_t.hypha:10: bad might not terminate', empty + bad('ℕ → ÷ Empty', '| n = since (bad n) (λ (e : Empty) → irr e)'))            // what isn't evaluated still counts
only('U÷/U÷.hypha', '_t.hypha:10: bad might not terminate', empty + bad('ℕ → ÷ Empty', '| n = since (irr 0) (λ (m : ℕ) → bad m)'))
only('U÷/U÷.hypha', '_t.hypha:10: expected ÷ Empty, got ÷ ℕ', empty + bad('÷ Empty', 'irr 0'))
// all of them together, in another order
const every = (want, src) => only('U⇓/U⇓.hypha', want, 'use "U÷/U÷.hypha"\nuse "U□/U□.hypha"\nuse "U≡/U≡.hypha"\n' + src)
// a type is formed as its former says: U 1 has U 0 and ℕ → U 0 in it, but not ℕ, though a type can be in any universe
for (const p of ['(U 0) ℕ', 'ℕ (U 0)', '(U 0) (ℕ → ℕ)']) every('_t.hypha:9: expected U 1, got U 0', `Path (⟨ i ⟩ U 1) ${p}`)
every('"U 0 ≡ (ℕ → U 0) : U 2"', 'Path (⟨ i ⟩ U 1) (U 0) (ℕ → U 0)'); every('"ℕ → U 0 : U 1"|"÷ (U 1) : U 2"|"□ (U 0 → U 3) : U 4"', 'ℕ → U 0\n÷ (U 1)\n□ (U 0 → U 3)')
for (const p of ['□ 3', '÷ 3', '3 → ℕ', 'ℕ → 3', 'Path (⟨ i ⟩ 3) 0 0']) every('_t.hypha:9: not a type: this has type ℕ', p)
every('"λ x0 → refl : ÷ (2 ≡ 3) → 2 ≡ 3"', 'λ (p : ÷ (2 ≡ 3)) → since p (λ (q : 2 ≡ 3) → q)')
every('_t.hypha:9: since can\'t say which one x ≡ x is about', 'λ (p : ÷ ℕ) → since p (λ (n : ℕ) → refl n)')
every('"λ x0 → λ x1 → λ x2 → λ x3 → irr : (x0 : U 0) → (x1 : U 0) → (x0 ≡ x1) → ÷ x0 → ÷ x1"', 'λ (A B : U 0) (p : A ≡ B) (x : ÷ A) → coe (⟨ i ⟩ ÷ (p @ i)) 0 1 x')
every('"mk 2 irr refl : P"', 'data P:\n  U 0\n  | mk : Π (n : ℕ) → ÷ ℕ → n ≡ n → P\nrun (mk 2 (irr 3) (refl 2))')
every('"U 1 : U 2"|"ℕ → ℕ : U 0"|"0 ≡ 0 : U 0"|"ℕ : U 0"', 'run (U 1)\nrun (ℕ → ℕ)\nrun (0 ≡ 0)\nrun ℕ')
every('"1 : ℕ"', 'def f:\n  □ ℕ → ℕ\n  | (box (suc n)) = 1\n  | c = 0\nf (box 3)')
only('U⇓/U⇓.hypha', '"1099511627776 : ℕ"', 'repr plus (λ (m n) (m + n))\ndef power:\n  ℕ → ℕ → ℕ\n  | 0 m = m\n  | (suc n) m = power n (plus m m)\nrun (power 40 1)'); only('U⇓/U⇓.hypha', '_t.hypha:6: fruit: unbound □', '□ ℕ')
// 菌連: relations, run in any direction, and a search that is fair
is('菌連 demo', node('gen/hypha.vau', '菌連/demo.hypha').split('\n').join('|'), '((1 2 3))|((() (1 2)) ((1) (2)) ((1 2) ()))|(("show_list" ("show_list" "show_nat")))|(("λ" 0 ("λ" 1 ("λ" 2 (1 (0 2))))))|(("λ" 0 ("λ" 1 ("λ" 2 ((0 2) (1 2))))))|()')
const r = (want, src) => t(want, src, 'use "菌連/菌連.hypha"\n')
r('((1 2))', 'solve 9 \\q -> fresh a b:\n  q ≐ [a, b]\n  [a, 2] ≐ [1, b]'); r('()', 'solve 9 \\q -> [q, q] ≐ [1, 2]'); r('(_0)', 'solve 9 \\q -> yes')
r('()', 'solve 9 \\q -> q ≐ ["f", q]')                                                   // or it would contain itself
r('(1 2)', 'def forever q = fresh x: forever q\nsolve 2 \\q -> either\n  | forever q\n  | q ≐ 1\n  | q ≐ 2')
r('(5)', 'def f s = fresh x:\n  x ≐ 5\n  s ≐ x\nsolve 9 \\q -> f q')                              // the names fresh uses are its own
r('((1 2) (1 3))', 'solve 9 \\q -> fresh x y:\n  q ≐ [x, y]\n  x ≐ 1\n  either\n  | y ≐ 2\n  | y ≐ 3')
// names, as forms on top: x ↦ b is the same for any name
is('α菌連 demo', node('gen/hypha.vau', '菌連/α-demo.hypha').split('\n').join('|'), '(1)|()|(((a0 _1) "if" ("#" a0 _1)))|(("→" ("→" _0 _0) ("→" _0 _0)))')
t('(#f)', 'solve 1 \\q -> q ≐ is_former "%λ"', 'use "菌連/菌連.hypha"\n')                       // which the core knows nothing of
const α = (want, src) => t(want, src, 'use "菌連/α菌連.hypha"\n')
α('(_0)', 'solve 9 \\q -> new a b: (a ↦ b ↦ [a, b]) ≐ (b ↦ a ↦ [b, a])'); α('()', 'solve 9 \\q -> new a b: (a ↦ b ↦ a) ≐ (a ↦ b ↦ b)')
α('()', 'solve 9 \\q -> new a:\n  a # q\n  q ≐ [1, a]'); α('((%λ (a0) (1 a0)))', 'solve 9 \\q -> new a:\n  a # q\n  q ≐ (a ↦ [1, a])')
α('()', 'solve 9 \\q -> new a b: (a ↦ q) ≐ (b ↦ a)'); α('(b0)', 'solve 9 \\q -> new a b: (a ↦ q) ≐ (a ↦ b)')
α('(((a0 _1) "if" ("#" a0 _1)))', 'solve 9 \\q -> fresh t:\n  new a:\n    a # t\n    q ≐ [a, t]')
α('()', 'solve 9 \\q -> fresh t:\n  new a:\n    a # t\n    [t, q] ≐ [q, a]')
// calls, on top of names: ≐ is up to β and η, and unknown functions of variables have one best answer, others many
const calls = (want, src) => t(want, src, 'use "菌連/calling.hypha"\n')
calls('((%λ (y0) (f1 (y0 y0))))', 'solve_calls 9 \\q -> new x f:\n  x # q\n  q · x ≐ f · (x · x)')
calls('((%λ (y0) (suc1 y0)) (%λ (y0) (suc1 m2)))', 'solve_calls 9 \\q -> new suc m: q · m ≐ suc · m')
calls('(_0)', 'solve_calls 9 \\q -> new f x: (x ↦ f · x) ≐ f'); calls('()', 'solve_calls 9 \\q -> new f g: (g ↦ f · g) ≐ g')
calls('((%λ (y0) ((g1 y0) y0)))', 'solve_calls 9 \\q -> new x n m g: with x q (n ↦ x · n) ≐ (m ↦ g · m · m)')
calls('()', 'solve_calls 9 \\q -> new x n: with x q (n ↦ x) ≐ (n ↦ n)')
// typing rules as relations: they check, infer and find, for terms as they are written
is('菌連 rules', node('gen/hypha.vau', '菌連/rules-demo.hypha').split('\n').join('|'), '(#t)|(((((cons ℕ) zero) zero) (nil ℕ)))|(((Vec ℕ) (suc zero)))|((%λ (x0) (%λ (x1) ((((cons x0) zero) x1) (nil x0)))))|()|()|(("U" 1))')
const rules = (want, src) => t(want, src, 'use "菌連/vectors.hypha"\n')
rules('()', 'checks names (cons_ ℕ zero zero (nil ℕ)) (vec ℕ zero)'); rules('()', 'infers names (fn \\x -> x · x)'); rules('()', 'infers names (symbol "free")')
rules('()', 'checks names (fn \\x -> (fn \\_ -> zero) · (x · zero)) (to ℕ ℕ)')                      // thrown away, under a binder
rules('((%λ (x0) x0))', 'checks names (fn \\x -> (fn \\_ -> x) · (suc x)) (to ℕ ℕ)')
rules('()', 'checks names (pi U0 \\a -> a) U0'); rules('(("U" 1))', 'infers names (pi U0 \\a -> to a a)'); rules('()', 'infers names (pi zero \\_ -> ℕ)')
rules('()', 'checks names (fn \\x -> x) (to zero zero)'); rules('()', 'are_types [[symbol "x", zero]]')       // what isn't a type has no terms
rules('((%λ (x0) (%λ (x1) x1)))', 'checks names ((fn \\_ -> fn \\A -> fn \\x -> x) · zero) (pi U0 \\A -> to A A)')   // the types of A and x are known late
rules('(((((cons ℕ) (suc zero)) zero) ((((cons ℕ) zero) zero) (nil ℕ))))', 'finds 7 names (vec ℕ (suc (suc zero)))')
rules('()', 'finds 3 names (pi U0 \\A -> A)')
// f is used twice, so when the second Π needs its universe, that is an unknown with a substitution to do. It has to be waited for
rules('((("Π" ("Π" ℕ (%λ (y0) ("U" (_1 y2 "↔" y0)))) (%λ (x3) ("U" (_4 x5 "↔" x3)))) "if" ("#" x5 _1) ("larger" 0 (_1 y2 "↦" zero) _6) ("typed" ("U" (_1 y2 "↔" x7)) ("U" _8)) ("larger" 0 _8 _9) ("larger" 0 _6 _4)))',
  'infers names (fn \\f -> pi (vec ℕ ((fn \\_ -> zero) · (f · zero))) \\_ -> pi ℕ \\_ -> f · zero)')
// find: search for UΠ, which checks what is found
is('菌連 proofs', node('gen/hypha.vau', '菌連/proofs.hypha').split('\n').join('|'), '"λ x0 → λ x1 → λ x2 → λ x3 → λ x4 → λ x5 → x4 (x3 x5) : (x0 : U 0) → (x1 : U 0) → (x2 : U 0) → (x0 → x1) → (x1 → x2) → x0 → x2"|"cons ℕ 1 0 (cons ℕ 0 0 (nil ℕ)) : Vec ℕ 2"|"λ x0 → refl : (x0 : ℕ) → plus x0 0 ≡ x0"|"λ x0 → refl : (x0 : ℕ) → plus x0 0 ≡ x0"')
const finds = (want, src, before = '') => t(want, src, 'use "U□/same.hypha"\nkeywords "菌連/find.hypha"\n' + before)
finds('"λ x0 → λ x1 → λ x2 → λ x3 → λ x4 → λ x5 → x3 x5 (x4 x5) : (x0 : U 0) → (x1 : U 0) → (x2 : U 0) → (x0 → x1 → x2) → (x0 → x1) → x0 → x2"', 'def s : Π (A B C : U 0) → (A → B → C) → (A → B) → A → C = find\ns')
finds('_t.hypha:3: found nothing for (x0 : U 0) → (x1 : U 0) → ((x0 → x1) → x0) → x0', 'def peirce : Π (A B : U 0) → ((A → B) → A) → A = find')
finds('_t.hypha:3: found nothing for (x0 : ℕ) → (x1 : ℕ) → x0 ≡ x1', 'def same : Π (m n : ℕ) → m ≡ n = find')
// types that can only be computed once something else is found: a goal's, and a variable's
const later = 'data T:\n  ℕ → U 0\n  | t : Π (n : ℕ) → T n\ndata Is:\n  ℕ → U 0\n  | three : Is 3\ndata D:\n  ℕ → U 0\n  | five : D 5\ndata Both (A B : U 0):\n  U 0\n  | both : A → B → Both A B\ndata Done:\n  U 0\n  | done : Done\n'
finds('"done : Done"', 'def skip:\n  Π (n : ℕ) → T n → ℕ → ℕ\n  | 0 v m = m\n  | (suc n) v m = m\ndef start:\n  Π (k : ℕ) → (Π (v : T k) → Both (D (skip k v 5)) (Is k)) → Done\n  λ (k : ℕ) (f : Π (v : T k) → Both (D (skip k v 5)) (Is k)) → done\ndef found : Done = find start both five three\nfound', later)
finds('"done : Done"', 'def pick:\n  ℕ → ℕ → ℕ\n  | 0 m = m\n  | (suc n) m = m\ndef start:\n  Π (k : ℕ) → (D (pick k 5) → Both (D 5) (Is k)) → Done\n  λ (k : ℕ) (f : D (pick k 5) → Both (D 5) (Is k)) → done\ndef found : Done = find start both three\nfound', later)
// types as arguments, each by the rule of its former
const wrap = 'data Wrap (A : U 0):\n  U 0\n  | wrap : A → Wrap A\n'
finds('"wrap (□ ℕ) (box 0) : Wrap (□ ℕ)"', 'def t : Π (c : □ ℕ) → Wrap (□ ℕ) = find wrap\ndef c : □ ℕ = box 0\ndef u : Wrap (□ ℕ) = find wrap c\nu', wrap)
finds('"λ x0 → wrap ((x1 : ℕ) → x1 ≡ x1) (λ x1 → refl) : ((x0 : ℕ) → x0 ≡ x0) → Wrap ((x1 : ℕ) → x1 ≡ x1)"', 'def t : Π (p : Π (n : ℕ) → n ≡ n) → Wrap (Π (n : ℕ) → n ≡ n) = find wrap\nt', wrap)
t('"λ x0 → wrap (÷ ℕ) irr : ÷ ℕ → Wrap (÷ ℕ)"', 'use "U÷/U÷.hypha"\nkeywords "菌連/find.hypha"\n' + wrap + 'def t : ÷ ℕ → Wrap (÷ ℕ) = find wrap\nt', '')
finds("_t.hypha:3: n is not code, so box can't use it", 'def f : ℕ → □ ℕ = λ (n : ℕ) → box ((λ (x : ℕ) → x) (find))')
finds('_t.hypha:4: f might not terminate', d('Π (n : ℕ) → n ≡ suc n', 'n = find f').trimEnd())
// UΓ: code with variables
is('UΓ demo', node('gen/hypha.vau', 'UΓ/demo.hypha').split('\n').join('|'), ['box (λ x0 → plus 2 x0) : □ (ℕ → ℕ)', 'λ x0 → λ x1 → 2 : ℕ → ℕ → ℕ', 'λ x0 → plus x0 x0 : ℕ → ℕ', '7 : ℕ', '2 : ℕ', 'λ x0 → 1 : ℕ → ℕ', '8 : ℕ'].map(x => `"${x}"`).join('|'))
const g = (want, src) => { writeFileSync('_t.hypha', 'use "UΓ/UΓ.hypha"\nuse "U≡/U≡.hypha"\n' + plus + src + '\n'); is(src, node('gen/hypha.vau', '_t.hypha').replace(/^_t.hypha:\d+: /m, '').split('\n').join('|'), want) }
g('"λ x0 → λ x1 → λ x2 → λ x3 → λ x4 → λ x5 → refl : (x0 : □ (U 0)) → (x1 : □ (U 0)) → (x2 : U 0) → (x3 : □ ($ x0 → x2)) → (x4 : □ ($ x1 → $ x0)) → (x5 : $ x1) → $ x3 ($ x4 x5) ≡ $ x3 ($ x4 x5)"',
  'def p : Π (Γ Δ : Ctx) (A : U 0) (c : Γ ⊢ A) (r : Δ ⊢ $ Γ) (d : $ Δ) → eval Δ A (subst Γ Δ A c r) d ≡ eval Γ A c (eval Δ ($ Γ) r d) = λ (Γ Δ : Ctx) (A : U 0) (c : Γ ⊢ A) (r : Δ ⊢ $ Γ) (d : $ Δ) → refl ($ c ($ r d))\np')
g('"box (λ x0 → suc (plus x0 x0)) : □ (ℕ → ℕ)"', 'subst (box ℕ) (box ℕ) ℕ (box (λ (x : ℕ) → suc x)) (box (λ (x : ℕ) → plus x x))')
g('expected □ (None → ℕ), got □ (ℕ → ℕ)', 'eval (box None) ℕ (box (λ (x : ℕ) → x))'); g('expected □ (U 0), got □ (U 1)', 'box (U 0) ⊢ ℕ')
// ⇝: operatives
const o = (want, src) => g(want, 'def value : ℕ ⇝ ℕ = ϝ Γ (c : ℕ) r → $ c r\ndata Seen:\n  U 1\n  | seen : Π (Γ : Ctx) → Γ ⊢ ℕ → Seen\ndef look : ℕ ⇝ Seen = ϝ Γ (c : ℕ) r → seen Γ c\n' + src)
o('"seen (box None) (box (λ x0 → 3)) : Seen"|"λ x0 → seen (box ℕ) (box (λ x1 → suc x1)) : ℕ → Seen"', 'look 3\nλ (x : ℕ) → look (suc x)')
o('"λ x0 → seen (box ℕ) (box (λ x1 → value (box ℕ) (box (λ x2 → plus x2 x2)) x1)) : ℕ → Seen"', 'λ (x : ℕ) → look (value (plus x x))')
o('"λ x0 → seen (box None) (box (λ x1 → suc ($ x0))) : □ ℕ → Seen"', 'λ (c : □ ℕ) → look (suc ($ c))')                              // $ is as in box
o('"λ x0 → λ x1 → x0 (box ℕ) (box (λ x2 → suc x2)) x1 : (ℕ ⇝ ℕ) → ℕ → ℕ"', 'λ (f : ℕ ⇝ ℕ) (x : ℕ) → f (suc x)')
o('"(ℕ ⇝ ℕ) ⇝ ℕ : U 1"|"ℕ ⇝ ℕ → ℕ : U 1"', '(ℕ ⇝ ℕ) ⇝ ℕ\nℕ ⇝ ℕ → ℕ'); o('"3 : ℕ"', '(ϝ Γ (c : ℕ) r → λ (x : ℕ) → plus x ($ c r)) 1 2')
o('"refl : seen (box None) (box (λ x0 → 4)) ≡ seen (box None) (box (λ x0 → 4))"', 'def on : ℕ ⇝ Seen = ϝ Γ (c : ℕ) r → look ($ c r)\ndef p : on (suc 3) ≡ look (suc 3) = refl (look (suc 3))\np')   // passed on as it is
// an operand means the same in its environment, whatever its variables are, and in operands of operands
const means = (xs, a) => o('', `def p : Π ${xs} → ${a('value')} ≡ ${a('')} = λ ${xs} → refl (${a('')})`)
means('(x y z : ℕ)', f => `${f} (plus z (${f} (plus y (${f} (plus x z)))))`)
means('(A : Ctx) (x : $ A) (f : $ A → ℕ)', f => `${f} (${f} (f x))`)
o('', vec + 'def p : Π (n : ℕ) (v : Vec ℕ n) (f : Π (m : ℕ) → Vec ℕ m → ℕ) → value (value (f n v)) ≡ f n v = λ (n : ℕ) (v : Vec ℕ n) (f : Π (m : ℕ) → Vec ℕ m → ℕ) → refl (f n v)')
o('"λ x0 → λ x1 → plus x0 x1 : ℕ → ℕ → ℕ"', 'def And : ℕ = 0\nλ (x y : ℕ) → value (plus x y)')
// a pattern can decide what a variable is, here that m is n
o('"seen (box ℕ) (box (λ x0 → plus x0 x0)) : Seen"', same.split('data Next')[0] + 'def f:\n  Π (m n : ℕ) → Same m n → Seen\n  | m n (same k) = look (plus m n)\nf 3 3 (same 3)')
// calls in patterns
o('"box 3 : □ ℕ"|"box 9 : □ ℕ"', d('□ ℕ → □ ℕ', '(box (value a)) = a', 'c = box 9') + 'f (box (value 3))\nf (box 3)'); o('"box 6 : □ ℕ"', d('□ (ℕ → ℕ) → □ ℕ', '(box (λ (x : ℕ) → value a)) = box ($ a 5)', 'c = box 9') + 'f (box (λ (y : ℕ) → value (suc y)))')
o('a name in this pattern would be for code of only some variables', d('□ (ℕ → ℕ → ℕ) → ℕ', '(box (λ (x y : ℕ) → value a)) = 1', 'c = 0'))
// what an operative gives can depend on all it gets
o('"λ x0 → λ x1 → λ x2 → x1 : ϝ x0 (x1 : ℕ) x2 ⇝ □ ($ x0 → ℕ)"|"λ x0 → box (λ x1 → suc x1) : ℕ → □ (ℕ → ℕ)"', 'def quoted : ϝ Γ (c : ℕ) r ⇝ Γ ⊢ ℕ = ϝ Γ (c : ℕ) r → c\nquoted\nλ (x : ℕ) → quoted (suc x)')
o('"λ x0 → λ x1 → refl : (ϝ x0 (x1 : ℕ) x2 ⇝ $ x1 x2 ≡ 0) → (x1 : ℕ) → suc x1 ≡ 0"|"ℕ ⇝ U 1 : U 2"', 'λ (f : ϝ Γ (c : ℕ) r ⇝ $ c r ≡ 0) (x : ℕ) → f (suc x)\nϝ Γ (c : ℕ) r ⇝ U 1')
o('expected ϝ x0 (x1 : ℕ) x2 ⇝ $ x1 x2 ≡ 0, got ϝ x0 (x1 : ℕ) x2 ⇝ $ x1 x2 ≡ $ x1 x2', 'def bad : ϝ Γ (c : ℕ) r ⇝ $ c r ≡ 0 = ϝ Γ (c : ℕ) r → refl ($ c r)'); o('not a type: this has type ℕ', 'ϝ Γ (c : ℕ) r ⇝ 3')
// a solver, as an operative that gives a proof
is('UΓ solver', node('gen/hypha.vau', 'UΓ/solver-demo.hypha').split('\n').join('|'), ['λ x0 → λ x1 → refl : (x0 : ℕ) → (x1 : ℕ) → times (plus x0 x1) (plus x0 x1) ≡ plus (times x0 x0) (plus (plus (times x0 x1) (plus (times x0 x1) 0)) (times x1 x1))', 'λ x0 → λ x1 → unsolved : ℕ → ℕ → Unsolved'].map(x => `"${x}"`).join('|'))
const v = (want, src) => { writeFileSync('_t.hypha', 'use "UΓ/solver.hypha"\nuse "UΓ/arithmetic.hypha"\n' + src + '\n'); is(src, want.test(node('gen/hypha.vau', '_t.hypha')), true) }
v(/^"λ x0 → λ x1 → λ x2 → refl : .* ≡ plus x0 \(plus x1 x2\)"$/m, 'λ (x y z : ℕ) → prove (plus (plus x y) z ≟ plus x (plus y z))')
v(/expected .* ≡ plus x0 0, got/, 'def p : Π (x : ℕ) → x ≡ plus x 0 = λ (x : ℕ) → refl x')                       // without it
v(/expected .* ≡ suc x0, got .*Unsolved/, 'def p : Π (x : ℕ) → plus x 0 ≡ suc x = λ (x : ℕ) → prove (plus x 0 ≟ suc x)')
v(/^"λ x0 → λ x1 → refl : .* ≡ .*"$/m, 'λ (f : ℕ → ℕ) (x : ℕ) → prove (plus (f x) (plus x (f 0)) ≟ plus (plus (f 0) (f x)) x)')   // anything else is an unknown
v(/^"λ x0 → λ x1 → λ x2 → λ x3 → refl : .*"$/m, 'λ (a b c d : ℕ) → prove (plus (plus a b) (plus c d) ≟ plus d (plus (plus c b) a))')
v(/ → refl : /, 'λ (x y : ℕ) → prove (times (plus x y) (times (plus x y) (plus x y)) ≟ plus (times x (times x x)) (plus (times 3 (times x (times x y))) (plus (times 3 (times x (times y y))) (times y (times y y)))))')
v(/^"λ x0 → λ x1 → refl : .*"\n"refl : 12 ≡ 12"\n"λ x0 → refl : .* ≡ 0"$/, 'λ (f : ℕ → ℕ) (x : ℕ) → prove (times (f x) (suc x) ≟ plus (f x) (times x (f x)))\nprove (times 3 4 ≟ 12)\nλ (x : ℕ) → prove (times x 0 ≟ 0)')
v(/^"λ x0 → λ x1 → unsolved : .*"\n"λ x0 → unsolved : .*"$/, 'λ (x y : ℕ) → prove (times (plus x y) (plus x y) ≟ plus (times x x) (times y y))\nλ (x : ℕ) → prove (times x x ≟ times x (times x x))')
v(/ → refl : /, 'λ (a b c d e f : ℕ) → prove (plus a (plus b (plus c (plus d (plus e (plus f 8))))) ≟ plus 8 (plus f (plus e (plus d (plus c (plus b a))))))')   // in seconds, not minutes
v(/unsolved : .* → Unsolved"\n.*unsolved : .* → Unsolved"\n"unsolved : Unsolved"$/, 'λ (f : ℕ → ℕ) (x : ℕ) → prove (plus (f x) x ≟ plus (f 0) x)\nλ (x : ℕ) → prove (plus x x ≟ x)\nprove (2 ≟ 3)')
// what must not be: telling equal things apart, by the operand or by the types of its variables
o("box can't use i", 'λ (n : ℕ) (p : n ≡ 0) → ⟨ i ⟩ look (p @ i)')
o("box can't use i", 'data T (f : ℕ → ℕ):\n  U 0\n  | t : T f\ndef right:\n  Π (n : ℕ) → plus n 0 ≡ n\n  | 0 = refl 0\n  | (suc n) = ⟨ i ⟩ suc (right n @ i)\ndef p : (λ (n : ℕ) → plus n 0) ≡ (λ (n : ℕ) → n) = ⟨ i ⟩ λ (n : ℕ) → right n @ i\n⟨ i ⟩ λ (x : T (p @ i)) (h : T (p @ i) → ℕ) → look (h x)')
o('expected ℕ → ℕ, got ℕ ⇝ ℕ', '(λ (f : ℕ → ℕ) → f 1) value'); o('expected ℕ, got U 0', 'value ℕ')                              // a function can't look
o('an operand can only use variables of types in U 0, not A : U 0', 'λ (A : U 0) (x : A) (f : A → ℕ) → value (f x)')
o("the type of an operand can't depend on a variable in it: x ≡ x", 'def any : Π (A : U 0) → A ⇝ A = λ (A : U 0) → ϝ Γ (c : A) r → $ c r\nλ (x : ℕ) → any (x ≡ x) (refl x)')
o('expected ϝ Γ (c : A) r →', 'ϝ (c : ℕ) r → 0'); o("r is not code, so box can't use it", 'ϝ Γ (c : ℕ) r → box ($ c r)')
o('f might not terminate', 'data Empty:\n  U 0\n' + d('ℕ → Empty', 'n = (ϝ Γ (c : Empty) r → $ c r) (f n)')); o("a constructor can't take functions from its own data type", 'data Bad:\n  U 1\n  | bad : (Bad ⇝ ℕ) → Bad')
// actors: what they send to "o", in the first turns
const acts = (want, body, more = '') => t(want, `def any_mail _ = true\ndef all n = if n == 0 | 0 | (let m = receive any_mail: let _ = send "o" m: all (n - 1))\n${more}\nmap (\\m -> m.tail.head) (turn (begin \\_ -> ${body}) [] 100).tail.head`,
  'use "actors/actors.hypha"\nkeywords "actors/counting.hypha"\ngrammar "hypha/ops.hypha" infixl infixr infix\n')
acts('(1 2 3)', 'let a = spawn (\\_ -> all 3): let _ = send a 1: let _ = send a 2: send a 3')
acts('(2 1 3)', 'let a = spawn (\\_ -> let two = receive (\\m -> m == 2): let _ = send "o" two: all 2): map (send a) [1, 2, 3]')          // the others keep their order
acts('(5)', 'let a = spawn (\\_ -> send "o" (receive (\\m -> 3 < m))): map (send a) ["a", 5]')                                  // a question that fails is a no
acts('(("died" (#t #t #t #f) "not a pair: 1"))', 'let _ = trap 0: let _ = spawn (\\_ -> head 1): all 1')
acts('(("died" (#t #t #t #f) "done"))', 'let _ = trap 0: let _ = spawn (\\_ -> 0): all 1')
acts('(1)', 'let _ = spawn (\\_ -> 0): let _ = yield 0: let _ = yield 0: send "o" 1')                                            // linked to one that was done
acts('()', 'let _ = spawn (\\_ -> error "x"): let _ = yield 0: let _ = yield 0: send "o" 1')                                      // and to one that failed
acts('(#t #f)', 'let _ = trap 0: let a = spawn (\\_ -> 0): let _ = receive any_mail: let b = respawn a (\\_ -> all 1): let _ = send "o" (a == b): let c = spawn (\\_ -> 0): send "o" (a == c)')
acts('(1)', 'let a = spawn (\\_ -> all 1): let _ = respawn a (\\_ -> all 2): map (send a) [1, 2]')                                   // only if it is dead
acts('(#t)', 'let _ = trap 0: let a = spawn parent: let m = receive any_mail: let _ = receive any_mail: let _ = respawn a parent: send "o" (m == receive any_mail)', 'def parent _ = let _ = send first_one (spawn (\\_ -> all 1)): error "x"')   // its children died with it, and get their names again
acts('(#f)', 'let _ = trap 0: let a = spawn parent: let m = receive any_mail: let _ = receive any_mail: let _ = respawn a parent: send "o" (m == receive any_mail)', 'def parent _ = let _ = send first_one (spawn (\\_ -> all 1)): 0')   // but not if one lives on
acts('(("died" (#t #t #f) "nobody"))', 'let _ = trap 0: let _ = link [true, true, false]: all 1')
t('()\n()', `def block_of f = (turn (begin f) [] 20).head
def idle _ = receive (\\_ -> false)
(the first_one (block_of \\_ -> let _ = spawn (\\_ -> 0): idle 0)).links
(the first_one (block_of \\_ -> let _ = trap 0: let _ = spawn (\\_ -> error "x"): idle 0)).links`, 'use "actors/actors.hypha"\n')   // who died is linked no more
acts('((#t #t #t #f) "too much mail")', 'let _ = trap 0: let _ = spawn (\\_ -> flood (self 0)): let m = receive any_mail: map (send "o") m.tail', 'def flood me = send me 1 and flood me')   // it dies at once, though it never waits
acts('(1000 "too much mail")', 'let _ = trap 0: let a = spawn (\\_ -> picky 0): let _ = upto a 1000: let _ = send a 0: let _ = yield 0: let _ = upto a 1000: let _ = send "o" 1000: let _ = send a 1: send "o" (receive any_mail).tail.tail.head',
  'def picky _ = let _ = receive (\\m -> m == 0): picky 0\ndef upto a n = if n == 0 | 0 | send a n and upto a (n - 1)')   // what was received makes room again
acts('((1 "x") 2)', 'let me = self 0: let _ = map (send me) [1, 2]: let _ = send "o" (try (\\_ -> let m = receive any_mail: error [m, "x"]) (\\why -> why)): all 1')
acts('("others go on")', 'let _ = spawn (\\_ -> endless 0): send "o" "others go on"', 'counted\ndef endless n = endless (n + 1)')
acts('(no)', 'let a = spawn (\\_ -> send "o" (receive (\\m -> endless 0))): let _ = send a 1: send "o" (symbol "no")', 'counted\ndef endless n = endless (n + 1)')
{ // phagy leaves no actors, only a loop for each way things can be
  const those = `use "hypha/prelude.hypha"
use "actors/actors.hypha"
grammar "hypha/ops.hypha" infixl infixr infix
keywords "phagy/phagy.hypha"
def any_mail _ = true
def adder total:
  def m = receive any_mail
  send "o" (total + m)
  adder (total + m)
def echo _:
  send first_one (2 * receive any_mail)
  echo 0
def relay you:
  send you (receive any_mail)
  send "o" (receive any_mail)
  relay you
def care times who:
  def m = receive any_mail
  if kind m == "list"
  | send "o" m.tail.tail.head
    (if times == 0 | error "enough" | care (times - 1) (spawn \\_ -> adder 0))
  | send who m
    care times who
def boss _:
  trap 0
  care 1 (spawn \\_ -> adder 0)
def ever who:
  def m = receive any_mail
  if kind m == "list" | send "o" m.tail.tail.head and ever (respawn who flat) | send who m and ever who
def flat _ = forward (spawn \\_ -> adder 0)
def forward to = send to (receive any_mail) and forward to
def trying n:
  def m = receive any_mail
  send "o" (try (\\_ -> let x = receive any_mail: [m + x, n]) (\\why -> why))
  trying (n + 1)
def picky n = if receive any_mail == n or receive any_mail == 3 | send "o" "yes" and picky n | picky (n + 1)
def serve b events = if empty events | [] | (let r = uncounted_turn b [[first_one, events.head]] 20: cons (map (\\m -> m.tail.head) (second r)) (serve r.head events.tail))
def given = [1, 2, "x", 3, 4, "y", 5]
`
  for (const [who, want, loops] of [['adder 0', '((1) (3) () () () () ())', 2], ['relay (spawn echo)', '((2) (4) () () () () ())', 2],
    ['trap 0 and ever (spawn flat)', '((1) (3) ("expected number, got \\"x\\"") (3) (7) ("expected number, got \\"y\\"") (5))'],
    ['boss 0', '((1) (3) ("expected number, got \\"x\\"") (3) (7) ("expected number, got \\"y\\"") ())'], ['trying 0', '(() ((3 0)) () ("expected number, got \\"x\\"") () ("expected number, got \\"y\\"") ())'], ['picky 1', '(("yes") () () () () () ())']]) {
    t(want + '\n' + want, `def started = (uncounted_turn (begin \\_ -> ${who}) [] 20).head\ndef left = phagy (\\events -> serve started events)\nserve started given\nleft given`, those)
    const code = node('gen/hypha.vau', '--rewrite', '_t.hypha').split('\n').find(l => l.startsWith('(%define left '))
    is(`nothing of the actors is left: ${who}`, /serve|turn|the|block|receive|shift|adder|care/.test(code), false)
    if (loops) is(`loops: ${who}`, code.match(/define %f/g).length, loops)
  }
}
is('actors/demo.hypha', node('gen/hypha.vau', 'actors/demo.hypha'), `(("screen" 1) ("screen" 3))
(("screen" "expected number, got \\"a brick\\""))
(("screen" 5))
(("screen" "expected number, got \\"a brick\\""))
(("screen" 7))`)
rmSync('_t.hypha')
console.log(ok, 'ok')
