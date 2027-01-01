# U≡

[`U/Π/`](../Π) with cubical paths and quotient types: XTT (Sterling, Angiuli and Gratzer 2019), as a type former.

| | |
|---|---|
| `a ≡ b`, `Path L a b` | the type of paths from `a` to `b`. In `Path`, their types are the ends of the path `L` |
| `⟨ i ⟩ a` | a path: `a`, where `i` goes from 0 to 1 |
| `p @ r` | the point `r` of the path `p`: 0, 1 or a variable from `⟨ i ⟩` |
| `~ r` | `r` from the other end |
| `refl a` | the path that stays at `a` |
| `~ p`, `p ∙ q` | the path `p` backwards, and `p`, then `q` |
| `under f p` | what `f` makes of the path `p` |
| `coe L r r' a` | `a`, taken along `L` from `r` to `r'` |
| [`litmus.hypha`](litmus.hypha) | examples that must hold |

A constructor of a data type can be a path, `p : ... → c a ≡ c b`, which makes it a quotient.

| File | |
|---|---|
| [`≡.hypha`](≡.hypha) | use this one to write typed programs with paths |
| [`demo.hypha`](demo.hypha) | cases, proofs by computing and by induction, and normal forms |
| [`paths.hypha`](paths.hypha) | what paths are good for, and a quotient |
| [`nbe.hypha`](nbe.hypha) | a normalizer, proved correct |
| [`interval.hypha`](interval.hypha) | the rules |
| [`small.hypha`](small.hypha), [`litmus-small.hypha`](litmus-small.hypha) | the same on [the small checker](../Π/README.md#how-it-works-elaboratehypha), an experiment |

    node spore/spore.mjs gen/hypha.vau U/≡/nbe.hypha

## Examples

**[`demo.hypha`](demo.hypha).** `+` is by cases, which must cover everything and terminate. For `two_plus_two` and
`left_zero`, computing is enough. `right_zero` needs induction, which is just recursion:

    def right_zero : Π (n : ℕ) → n + 0 ≡ n
      | 0 = refl 0
      | (suc n) = ⟨ i ⟩ suc (right_zero n @ i)

In `ackermann`, no single argument always shrinks, but the two together do. The last lines show normal forms of functions.

**[`paths.hypha`](paths.hypha).**

| | |
|---|---|
| `funext` | functions that agree everywhere are equal |
| `J` | what holds for `a` holds for whatever equals it |
| `unique` | any two proofs of an equation are the same |
| `Pair` | a quotient: unordered pairs of numbers |
| `total` | a function on it, which has to treat both orders alike |

## A normalizer, proved correct: nbe.hypha

This is normalization by evaluation in the style of Altenkirch and Kaposi (2016). Terms are typed and equal up to conversion from
the start, so nothing can tell convertible terms apart, and they are evaluated into a predicate on terms, which carries the
proofs along. The language is combinators: simple types, `k` and `s`. It has no variables, so none of the paper's contexts and
renamings.

1. **The language.** `Ty` has the types, where `⇒` is infixr, like `→`, and `Tm` the terms, with an equation for `k` and one for `s`.
2. **Normal forms.** `NF` has the combinators without all their arguments. `Nf A t` is a normal form of `t`: one that is equal to `t`.
3. **The predicate.** `P A t` says that `t` has a normal form and, if it is a function, takes such arguments to such results.
4. **Evaluation.** By `eval`, every term satisfies it.
5. **Normalization.** `norm` takes the normal form out, and this is what the paper proves of it:

| | |
|---|---|
| `completeness` | a term equals its normal form |
| `soundness` | equal terms have the same normal form |
| `stability` | a normal form is its own |

So convertibility isn't trivial: a path from `tt` to `ff` would make their normal forms equal, which `tt_is_not_ff` refutes. The
last lines run it.

## How it works: interval.hypha

`["≡", A, B, a, b]` is the type of paths from `a : A` to `b : B`, and `["path", a, b]` is one. A path is known by its two ends, so
all paths of a type are equal. `end r p` is the end of `p` at `r`, 0 or 1.

**Paths.** Two things under `⟨ i ⟩` are equal if they are at both ends. So the body is checked twice, with 0 and with 1 for `i`, and
that is all there is to a path: `i` never appears in a value. `corner` reads a point of the interval as 0 or 1.

Only code can tell equal things apart, so a file with code gives what it has to `coded`, and it must be the same both times.
See [`U/□/`](../□).

**Laws of paths.** `~ p`, `p ∙ q` and `under f p` read the ends off the types of `p` and `q`, so proofs don't repeat them, and `p`
is run once, where `⟨ i ⟩` writes its body twice. Their code still mentions all of `p` and `q`, so a proof can't call itself unseen.

**Coercion.** `cast a b x` is `x : a` as an element of `b`, when there is a path from `a` to `b`. What it does for a type is up to
the former, as one more answer. For data, `remake` finds the arguments for a constructor of type `t`: new parameters, and the
others cast; and the type they reach.
