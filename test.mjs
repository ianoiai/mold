import { environment, run, show, read } from './digamma.mjs'
const t = (src, want) => { let got; try { got = show(run(src, environment()).at(-1)) } catch (e) { got = e.message }
  if (got !== want) { console.log('FAIL', src, '\n  got', got, 'want', want); process.exitCode = 1 } else n++ }
let n = 0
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
console.log(n, 'ok')
