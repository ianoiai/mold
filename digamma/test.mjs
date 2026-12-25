import { spawnSync } from 'node:child_process'
import { writeFileSync, rmSync } from 'node:fs'
let n = 0
const t = (src, want) => {                             // the last line that it prints
  writeFileSync('_t.vau', src)
  const r = spawnSync('node', ['digamma/digamma.mjs', '_t.vau'], { encoding: 'utf8' })
  const got = (r.stderr || r.stdout).trim().split('\n').at(-1)
  if (got === want) n++
  else { console.log('FAIL', src, '\n  got', got, 'want', want); process.exitCode = 1 }
}
t('(define loop (λ (n) (if (< n 1) "done" (loop (- n 1))))) (loop 300000)', '"done"')
t('(define sum (λ (n) (if (< n 1) 0 (+ n (sum (- n 1)))))) (sum 100000)', '5000050000')
t('(define up (λ (n) (if (< n 1) () (cons n (up (- n 1)))))) (car (map (λ (x) (* x 2)) (up 50000)))', '100000')
t('(define gen (λ (n) (if (< n 1) 0 (+ (shift k (k 1)) (gen (- n 1)))))) (reset (gen 50000))', '50000')
t("'(a . (b c))", '(a b c)'); t("'(a . b)", '(a . b)'); t("''x", '(quote x)')
t('(cond (#f 1) ((< 1 2) 5 6) (else 3))', '6'); t('(and #t 3)', '3'); t('(or #f 4)', '4')
t('(apply + (list 1 2))', '3'); t('((λ (a . r) r) 1 2 3)', '(2 3)'); t('(let (((a b) (list 1 2))) (+ a b))', '3')
t('nope', 'unbound: nope'); t('(1 2)', 'not a combiner: 1'); t('((λ (x) x))', 'missing operand: (x)'); t('((λ (x) x) 1 2)', 'too many operands: (2)')
t('((λ (x) (define x 2) x) 1)', '2'); t('(define x 1) ((λ () (define x 2))) x', '1')
t('(reset (+ 1 (reset (+ 10 (shift k (k (k 1)))))))', '22'); t('(+ 1 (shift k (k 1)))', '2'); t('(+ 1 (shift k 9))', '9')
t('(reset (cons 1 (reset (cons 2 (shift a (shift b (cons 3 ())))))))', '(1 3)')
t('(define e (here)) (eval (list (quote define) (quote z) 4) e) z', '4'); t('"a\\nb"', '"a\\nb"'); t('(car 1)', 'not a pair: 1')
t('(f', 'unexpected end of input'); t('λ', '#<operative>'); t('(here)', '#<environment>'); t('-5', '-5'); t('(define constructor 1) constructor', '1'); t('toString', 'unbound: toString')
t('(define fib (λ (n) (if (< n 2) n (+ (fib (- n 1)) (fib (- n 2)))))) (fib 22)', '17711')
// a call keeps its operative's code, but must not assume that the operator stays what it was
t('(define pick (λ (if) (if #f 1 2))) (define three (λ (a b c) (list a b c))) (list (pick if) (pick three) (pick if))', '(2 (#f 1 2) 2)')
t('(define f (λ () (m 1))) (define m list) (define a (f)) (define m quote) (define b (f)) (define m (λ (x) (+ x 1))) (list a b (f))', '((1) 1 2)')
t('(define g (λ (o) (o (+ 1 2)))) (list (g quote) (g list) (g quote) (g (ϝ (x) e (eval x e))))', '((+ 1 2) (3) (+ 1 2) 3)')
t('(define if (λ (a b c) (list a b c))) (if 1 2 3)', '(1 2 3)')
// macro: rewritten in the caller's environment, once for each place
t('(define swap (macro (ϝ (f a b) _ (list f b a)))) (define x 10) ((λ (x) (swap - 1 x)) 5)', '4')
t('(define unless (macro (ϝ (c x) _ (list if c #f x)))) (define f (λ (n) (unless (< n 3) n))) (list (f 1) (f 5))', '(#f 5)')
t('(define or (or #f 5)) or', '5'); t('(define else 1) (or #f else)', '1')
t('(define k2 (reset ((λ (a) (shift k k) (+ a 1)) 1))) (list (k2 0) (k2 0))', '(2 2)')
// what a function was made from
t('(define f ((λ (y) (λ (x) (+ x y))) 5)) (list (car (car (closure f))) (eval (list (quote f) 1) (extend (cdr (closure f)))) (closure car))', '((x) 6 #f)')
// long chains of returns don't grow the stack
t('(define f (λ (n) (if (< n 1) #t (if (f (- n 1)) #t #f)))) (f 100000)', '#t')
t('(define f (λ (n) (if (< n 1) 1 ((λ () (f (- n 1)) 2))))) (f 100000)', '2')
// faults
const caught = x => `(attempt (λ () ${x}) (λ (why) (list why)))`
for (const [x, why] of [['(+ "a" 1)', '"expected number, got \\"a\\""'], ['(string-length 3)', '"expected string, got 3"'], ["(eval 'x 2)", '"expected environment, got 2"'],
  ['(car ())', '"not a pair: ()"'], ['(1 2)', '"not a combiner: 1"'], ['nope', '"unbound: nope"'], ['(if)', '"expected pair, got ()"'], ['(+ . 3)', '"expected pair, got 3"'],
  ['(read "(a")', '"unexpected end of input"'], ['(load "/")', '"no such file: /"'], ["(error '(my reason))", '(my reason)'],
  ['(car (map car (list 1)))', '"not a pair: 1"'], [`(attempt (λ () (car 1)) (λ (why) (error 'again)))`, 'again']]) t(caught(x), `(${why})`)
t(caught('(list 1 2)'), '(1 2)'); t(`(error '(a "b"))`, '(a "b")'); t('(char "abc" -1)', '""'); t('(substring "abc" -5 2)', '"ab"'); t('(list (substring "" 1 0) (substring "abc" 2 -4) (substring "abc" 5 9))', '("" "" "")')
t(`(+ 1 ${caught('(+ 10 (shift k (k (k 1))))')})`, '22')                                        // attempt is a reset
t(`(define k ${caught('(car (shift k k))')}) (attempt (λ () (k 5)) (λ (why) 'outside))`, 'outside')     // a fault is for who resumes
t(`(define loop (λ (n) (if (< n 1) 'done ((λ () ${caught('(car n)')} (loop (- n 1))))))) (loop 100000)`, 'done')
t(`(define deep (λ (n) (if (< n 1) (car n) (+ 1 (attempt (λ () (deep (- n 1))) (λ (why) (error why))))))) ${caught('(deep 10000)')}`, '("not a pair: 0")')
{
  const { stdout } = spawnSync('node', ['digamma/digamma.mjs'], { input: '(define x 4)\n(car x)\n(+ x "a")\n\nx', encoding: 'utf8' })
  const want = 'ϝ> ϝ> not a pair: 4\nϝ> expected number, got "a"\nϝ> ϝ> 4\nϝ> \n'
  if (stdout === want) n++
  else { console.log('FAIL prompt\n  got', stdout); process.exitCode = 1 }
}
rmSync('_t.vau')
console.log(n, 'ok')
