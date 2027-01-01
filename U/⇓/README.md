# U⇓

[`U/Π/`](../Π) with programs that run, where names can mean something else than in proofs.

| | |
|---|---|
| `run a` | `a`'s value when running |
| `repr x e` | when running, `x` is `e`, which is hypha |
| [`litmus.hypha`](litmus.hypha) | examples that must hold |
| [`litmus-together.hypha`](litmus-together.hypha) | those of all theories at once |

| File | |
|---|---|
| [`⇓.hypha`](⇓.hypha) | use this one to run typed programs. When running, `ℕ` is a number of the host: a JavaScript one, so exact only up to 2^53 |
| [`run.hypha`](run.hypha) | the rules |
| [`small.hypha`](small.hypha), [`litmus-small.hypha`](litmus-small.hypha) | the same on [the small checker](../Π/README.md#how-it-works-elaboratehypha), an experiment |

## Running

    repr zero 0
    repr suc (λ (x) (x + 1))
    repr ℕ (λ (n) (if n == 0 | zero | suc (n - 1)))
    repr + (λ (m n) (m + n))
    repr * (λ (m n) (m * n))

A `repr` is hypha, and is what the name is when `run` runs a program: `run` evaluates the same code as the
checker, in another environment, and defines what the program needs there, whichever file it is from. So a `repr`
can be given for anything defined at the top of any file, and counts for every `run` after it. For a data type it
takes a value apart, for the cases of a function. Nothing checks it against the definition. The checker never uses
it, so a wrong one gives wrong answers but proves nothing; nor does a right one make checking faster.

There are examples in [`U/□/demo.hypha`](../□/demo.hypha).

## How it works: run.hypha

The checker and `run` have an environment each, so the two never mix. `reprs` has the values that `repr` gives, and
`running` keeps, under `scope`, the scope where the last program ran. A new `repr` puts `⊥` there, so that the next `run`
starts afresh.

| | |
|---|---|
| `load h c` | define what the code `c` needs in `h`, once |
| `run_rule` | shows a value with its type. A type is shown by its normal form, since that is all it is |
| `written t v` | `v : t` as text, where `v` may be a `repr`'s |
| `plain_constructor` | what a constructor is inside the `repr` of a data type, which takes values apart: the checker's, without parameters |
| `host_lambda` | the `λ` inside a `repr`, which has no types |
