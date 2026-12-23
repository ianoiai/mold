import { execFileSync, spawnSync } from 'node:child_process'
import { writeFileSync, readFileSync, rmSync } from 'node:fs'
const node = (...a) => { const r = spawnSync('node', ['digamma/digamma.mjs', ...a], { encoding: 'utf8' }); return (r.stdout + r.stderr).trim() }
let ok = 0
const is = (what, got, want) => { if (got === want) ok++; else { process.exitCode = 1; console.log(`FAIL ${what}\n  got  ${got}\n  want ${want}`) } }
for (const f of ['mycelium/mycelium', 'fruiting/fruiting', 'hypha/language', 'hypha/hypha'])
  is(`${f} rewrites itself`, node('mycelium/rewrite.vau', f + '.myc'), readFileSync(`gen/${f.split('/')[1]}.vau`, 'utf8').trim())
const t = (want, src, prelude = 'use "hypha/prelude.hypha"\n') => { writeFileSync('_t.hypha', prelude + src + '\n'); is(src, node('gen/hypha.vau', '_t.hypha'), want) }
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
is('operator-lines', node('gen/hypha.vau', 'hypha/inuse.hypha'), '15\n2')
is('any directory', spawnSync('node', [process.cwd() + '/digamma/digamma.mjs', process.cwd() + '/gen/hypha.vau', process.cwd() + '/hypha/inuse.hypha'], { cwd: '/', encoding: 'utf8' }).stdout.trim(), '15\n2')
const vau = node('gen/hypha.vau', '--rewrite', 'hypha/ops.hypha'); is('rewritten ops reads back', /%define rule/.test(vau), true)
writeFileSync('_t.vau', `(load "gen/mycelium.vau") (load "gen/fruiting.vau")
(define tiny (extend #f)) (variable 'f tiny) (variable 'x tiny)
(put tiny 'twice (ϝ (t s) _ (let (((x . u) (primary t s))) (cons (list '+ x x) u))))
(declare 'let (λ ((n _ . t) s) (variable n s) (λ () (list 'define n (expression t s)))) tiny)
(print (show (fruit-file "_t.hypha" (new-scope tiny "_t.hypha"))))`)
writeFileSync('_t.hypha', 'let y = f [x, twice (f x)]\nf y')
is('another language on the same pass', node('_t.vau'), '((define y (f (%list x (+ (f x) (f x))))) (f y))')
rmSync('_t.vau'); rmSync('_t.hypha'); console.log(ok, 'ok')
