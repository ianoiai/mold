# U÷

[`U/Π/`](../Π) with proofs that only matter by being there, after Pfenning (2001).

| | |
|---|---|
| `÷ A` | that there is an `A`, no matter which: all its values are equal |
| `irr a` | there is one, as `a` is one |
| `since p f` | for `p : ÷ A` and `f : A → B`, if `B` is irrelevant too, as its former says with `irrelevant = ⊤` |
| [`litmus.hypha`](litmus.hypha) | examples that must hold |

| File | |
|---|---|
| [`÷.hypha`](÷.hypha) | use this one to write typed programs with irrelevant proofs |
| [`demo.hypha`](demo.hypha) | examples |
| [`irrelevant.hypha`](irrelevant.hypha) | the rules |
| [`small.hypha`](small.hypha), [`litmus-small.hypha`](litmus-small.hypha) | the same on [the small checker](../Π/README.md#how-it-works-elaboratehypha), an experiment |

    node spore/spore.mjs gen/hypha.vau U/÷/demo.hypha

## Irrelevant proofs

`÷ A` says that there is an `A`, no matter which, so all its values are equal: a number below `n`, with an
`÷ (Less m n)`, is equal to any other with the same `m`. `irr a` is one, if there is an `a`, and `since p f` uses
`p : ÷ A` for a function `f : A → B`, where `B` is irrelevant too: a `÷`, or a path. The `a` is never evaluated.

## Examples

In [`demo.hypha`](demo.hypha), `Fin n` is a number below `n`: an `m`, with an `÷ (Less m n)`. `next` gives one more, and makes
the proof of it from the proof there was, with `since`. `unique` says that which proof it is doesn't matter, and holds by
computing alone.

## How it works: irrelevant.hypha

`["irr"]` is the only value there is, so the `a` of `irr a` is never evaluated: `irr` is an operative. But `a` stays in the
code, as a definition that needs itself there would prove anything.
