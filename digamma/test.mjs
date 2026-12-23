import { environment, run, show, compiled } from './digamma.mjs'
let n = 0
const t = (src, want) => {                             // each runs twice: interpreted, and compiled
  for (const through of [undefined, compiled]) {
    let got
    try { got = show(run(src, environment(), through).at(-1)) } catch (e) { got = e.message }
    if (got === want) n++
    else { console.log(through ? 'FAIL compiled' : 'FAIL', src, '\n  got', got, 'want', want); process.exitCode = 1 }
  }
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
// compiling must not assume that an operator stays what it was
t('(define pick (λ (if) (if #f 1 2))) (define three (λ (a b c) (list a b c))) (list (pick if) (pick three) (pick if))', '(2 (#f 1 2) 2)')
t('(define f (λ () (m 1))) (define m list) (define a (f)) (define m quote) (define b (f)) (define m (λ (x) (+ x 1))) (list a b (f))', '((1) 1 2)')
t('(define g (λ (o) (o (+ 1 2)))) (list (g quote) (g list) (g quote) (g (ϝ (x) e (eval x e))))', '((+ 1 2) (3) (+ 1 2) 3)')
t('(define if (λ (a b c) (list a b c))) (if 1 2 3)', '(1 2 3)')
// macro: rewritten in the caller's environment, once for each place when compiled
t('(define swap (macro (ϝ (f a b) _ (list f b a)))) (define x 10) ((λ (x) (swap - 1 x)) 5)', '4')
t('(define unless (macro (ϝ (c x) _ (list if c #f x)))) (define f (λ (n) (unless (< n 3) n))) (list (f 1) (f 5))', '(#f 5)')
t('(define or (or #f 5)) or', '5'); t('(define else 1) (or #f else)', '1')
// compile, from ϝ: an expression, a function, an operative, or anything else
t('(define x 4) (eval (compile (quote (+ x 1))) (here))', '5'); t('(compile (quote (+ 1 2)))', '#<code>')
t('(define f (λ (n) (if (< n 1) 0 (+ n (f (- n 1)))))) (define f (compile f)) (f 1000)', '500500')
t('(define y 3) (define q (compile (ϝ (x) e (list x (eval x e) y)))) (q (+ y y))', '((+ y y) 6 3)')
t('((compile +) 1 2)', '3'); t('(eval (compile 7) (here))', '7')
t('(define k2 (reset ((λ (a) (shift k k) (+ a 1)) 1))) (list (k2 0) (k2 0))', '(2 2)')
// long chains of returns don't grow the stack
t('(define f (λ (n) (if (< n 1) #t (if (f (- n 1)) #t #f)))) (f 100000)', '#t')
t('(define f (λ (n) (if (< n 1) 1 ((λ () (f (- n 1)) 2))))) (f 100000)', '2')
console.log(n, 'ok')
