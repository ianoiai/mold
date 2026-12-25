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
for (const f of sources.filter(f => /litmus[^/]*\.hypha$/.test(f) && f !== 'litmus/litmus.hypha')) is(f, node('gen/hypha.vau', f).replaceAll('\n"ok"', ''), '"ok"')
t('((4 "want" ("value" 5) "got" ("value" 3)) (5 "want" "a" "got" "_t.hypha:5: fruit: unbound nope") (6 "want" "a" "got" ("value" 1)))', 'keywords "litmus/litmus.hypha"\nlitmus:\n  5 = 1 + 2\n  fails "a" = nope\n  fails "a" = 1\n  6 = 6')
t('((5 "want" ("value" "4 : ℕ") "got" ("value" "3 : ℕ")))', 'use "UΠ/UΠ.hypha"\nkeywords "litmus/litmus.hypha"\nlitmus:\n  "3 : ℕ" = 3\n  "4 : ℕ" = 3', '')
t(e(2, 'missing body'), 'def x'); t(e(4, 'unbound nope'), 'def f x:\n  x\n  nope'); t('line 2: unexpected (', '(1 + 2'); t('line 3: unexpected 2', '[1,\n        2, 3]')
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

// UΠ with a type former from elsewhere: a unit type whose values are all the same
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
// functions of the language itself, from ϝ
const start = readFileSync('hypha/start.vau', 'utf8')
const ϝ = src => { writeFileSync('gen/_t.vau', `${start}\n(define language (start language))\n(define load (eval 'values_of runtime))\n${src}\n`); const r = node('gen/_t.vau').trimEnd(); rmSync('gen/_t.vau'); return r }
is('compiled', ϝ(`(print (show (list (pair? (closure (eval 'groups language))) (pair? (closure (eval 'filter language))))))
(define d (load "hypha/prelude.hypha"))
(print (show (reset (+ 1 (car (((eval 'map d) (λ (x) (shift k (k (k x))))) '(1)))))))`), '(#t #t)\n3')
is('shift past compiled code', ϝ(`(define of (λ (x) (eval x language)))
(put (of 'hypha) 'odd (λ (s) (λ (ts) (shift k ts))))
(print (show (((of 'expression) ((((of 'new_scope) (of 'hypha)) runtime) "x")) (cdr (cdr (car (((of 'parse) "odd") (of 'plain_table))))))))`), '()')
t('((* 2) 10)', 'def twice = operative \\xs e -> [symbol "*", 2, eval (head xs) e]\n[[symbol "*", 2], reset (\\_ -> 1 + shift \\k -> k (k 8))]')

// the demos of the theories, whose other examples are in their litmus.hypha
is('U≡ demo', node('gen/hypha.vau', 'U≡/demo.hypha').split('\n').join('|'), '"λ x0 → λ x1 → x1 : (x0 : U 0) → x0 → x0"|"3 : ℕ"|"5 : ℕ"|"λ x0 → refl : (x0 : ℕ) → plus x0 0 ≡ x0"|"9 : ℕ"|"λ x0 → suc (suc x0) : ℕ → ℕ"|"λ x0 → suc (ackermann 1 x0) : ℕ → ℕ"')
is('paths', node('gen/hypha.vau', 'U≡/paths.hypha'), '"5 : ℕ"')
is('U□ demo', node('gen/hypha.vau', 'U□/demo.hypha').split('\n').join('|'), ['6 : ℕ', '6402373705728000 : ℕ', 'box (λ x0 → times x0 (times x0 (times x0 1))) : □ (ℕ → ℕ)', '8000 : ℕ',
  'box (λ x0 → plus (plus (times 1 x0) (times x0 1)) 0) : □ (ℕ → ℕ)', '75 : ℕ', 'box (times 2 3) : □ ℕ'].map(x => `"${x}"`).join('|'))
is('U÷ demo', node('gen/hypha.vau', 'U÷/demo.hypha').split('\n').join('|'), '"fin 3 0 irr : Fin 3"|"fin 4 1 irr : Fin 4"')
is('菌連 demo', node('gen/hypha.vau', '菌連/demo.hypha').split('\n').join('|'), '((1 2 3))|((() (1 2)) ((1) (2)) ((1 2) ()))|(("show_list" ("show_list" "show_nat")))|(("λ" 0 ("λ" 1 ("λ" 2 (1 (0 2))))))|(("λ" 0 ("λ" 1 ("λ" 2 ((0 2) (1 2))))))|()')
is('α菌連 demo', node('gen/hypha.vau', '菌連/α-demo.hypha').split('\n').join('|'), '(1)|()|(((a0 _1) "if" ("#" a0 _1)))|(("→" ("→" _0 _0) ("→" _0 _0)))')
is('菌連 rules', node('gen/hypha.vau', '菌連/rules-demo.hypha').split('\n').join('|'), '(#t)|(((((cons ℕ) zero) zero) (nil ℕ)))|(((Vec ℕ) (suc zero)))|((%λ (x0) (%λ (x1) ((((cons x0) zero) x1) (nil x0)))))|()|()|(("U" 1))')
is('菌連 proofs', node('gen/hypha.vau', '菌連/proofs.hypha').split('\n').join('|'), '"λ x0 → λ x1 → λ x2 → λ x3 → λ x4 → λ x5 → x4 (x3 x5) : (x0 : U 0) → (x1 : U 0) → (x2 : U 0) → (x0 → x1) → (x1 → x2) → x0 → x2"|"cons ℕ 1 0 (cons ℕ 0 0 (nil ℕ)) : Vec ℕ 2"|"λ x0 → refl : (x0 : ℕ) → plus x0 0 ≡ x0"|"λ x0 → refl : (x0 : ℕ) → plus x0 0 ≡ x0"')
is('UΓ demo', node('gen/hypha.vau', 'UΓ/demo.hypha').split('\n').join('|'), ['box (λ x0 → plus 2 x0) : □ (ℕ → ℕ)', 'λ x0 → λ x1 → 2 : ℕ → ℕ → ℕ', 'λ x0 → plus x0 x0 : ℕ → ℕ', '7 : ℕ', '2 : ℕ', 'λ x0 → 1 : ℕ → ℕ', '8 : ℕ'].map(x => `"${x}"`).join('|'))
is('UΓ solver', node('gen/hypha.vau', 'UΓ/solver-demo.hypha').split('\n').join('|'), ['λ x0 → λ x1 → refl : (x0 : ℕ) → (x1 : ℕ) → times (plus x0 x1) (plus x0 x1) ≡ plus (times x0 x0) (plus (plus (times x0 x1) (plus (times x0 x1) 0)) (times x1 x1))', 'λ x0 → λ x1 → unsolved : ℕ → ℕ → Unsolved'].map(x => `"${x}"`).join('|'))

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
