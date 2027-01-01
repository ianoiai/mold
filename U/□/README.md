# U□

[`U/Π/`](../Π) with code as a value: programs that write and read programs, and proofs about them. This is layered modal
type theory (Hu and Pientka 2024), built on an older idea, ϝ's: an operative gets its operand as code (Shutt's `$vau`,
2010), and `box` is one.

| | |
|---|---|
| `□ A` | the type of code for an `A` |
| `box a` | code for `a` |
| `$ c` | what the code `c` means; inside a box, `c`'s code goes in this place |
| `(box p)` | a pattern: `p` is code too, where names that aren't defined at the top stand for any code. Under a `λ`, that is code of a function of its variables |
| `same a b` | for code `a` and `b`: `some` of a path between them if they are written the same, or else `none` |
| [`litmus.hypha`](litmus.hypha) | examples that must hold, with the other theories |
| [`litmus-alone.hypha`](litmus-alone.hypha) | by itself |
| [`litmus-elsewhere.hypha`](litmus-elsewhere.hypha) | running definitions of a file that knows nothing of it |

| File | |
|---|---|
| [`□.hypha`](□.hypha) | use this one to write typed programs with code in them |
| [`same.hypha`](same.hypha) | use this one to compare code too; it brings `U≡` |
| [`demo.hypha`](demo.hypha) | examples |
| [`code.hypha`](code.hypha) | the rules for `□`, `box` and `$` |
| [`compare.hypha`](compare.hypha) | the rule for `same` |
| [`small.hypha`](small.hypha), [`litmus-small.hypha`](litmus-small.hypha), [`compare-small.hypha`](compare-small.hypha) | the same on [the small checker](../Π/README.md#how-it-works-elaboratehypha), an experiment |

    node spore/spore.mjs gen/hypha.vau U/□/demo.hypha

## What a box may use

A box may only use what is defined at the top and its own variables. That goes for a box inside it too, which can't use the
variables of the code around it, even with `$`.

Code is only equal to code written the same, so equal things can have different code, and `box` is no function of what is
in it. That is why it can't use an `i` from around it either: see `⟨ i ⟩` in [`U/≡/interval.hypha`](../≡/interval.hypha).

`same a b` waits while code in `a` or `b` is unknown. It has type `Maybe (a ≡ b)`, so it is for code of types in `U 0`.

## Examples

These are from [`demo.hypha`](demo.hypha).

**Writing code.** `power n` is code for x to the n. With `n` known, the recursion is gone from the result:

    def power:
      ℕ → □ (ℕ → ℕ)
      | 0 = box (λ (x : ℕ) → 1)
      | (suc n) = box (λ (x : ℕ) → x * ($ (power n) x))
    power 3                         // box (λ x0 → x0 * (x0 * (x0 * 1)))
    run ($ (power 3) 20)            // 8000

**Reading code.** `derivative` finds the derivative of a polynomial from how it is written. What isn't x, a sum or a
product counts as constant:

    derivative (box (λ (x : ℕ) → x * x + 3))
                                    // box (λ x0 → 1 * x0 + x0 * 1 + 0)
    run ($ (derivative (power 3)) 5)                                                 // 75

**An optimizer that can't be wrong.** `Same c` is code that means the same as `c`, with the proof of it. `simplify` gives
that for any `c`, dropping zeros from sums, so `optimize`, which only takes the code out, is right by `optimize_is_right`:

    def optimize_is_right:
      Π (c : □ ℕ) → $ (optimize c) ≡ $ c
      λ (c : □ ℕ) → proof c (simplify c)
    optimize (box (0 + 2 * 3 + 0))                                     // box (2 * 3)

**Another meaning when a program runs.** `run` has a `repr` for `+` and for `*`, from [`U/⇓/`](../⇓). The
checker still computes with the definitions, as in `2 * 3`, but `run (factorial 18)` would be out of its reach.

## How it works: code.hypha

**Values.** `["□", A]` is the type of code for an `A`, and `["code", c]` is such code. Code that isn't known yet is stuck, and
stays in the code around it as `[$, [%constant v]]`; that is what `unknown_in` takes out.

**Splices.** A splice is a `$ c` inside a box. `spine` is the list `[$ c, arguments ...]` of one that is called.
`filled c e` is `c` with the code of its splices put in. `renamed known c k xs` is `c` with `x0`, `x1` ... from `k` on for its
variables, and what `xs` says for others. Where `filled` calls it, `k` is `far`: no program has that many variables around it.

**Rules.** `closed s c xs all` is `c`, if it can be code. `xs` are its own variables, and `all` has those of the code around it
too. `boxed` also gives the code to `coded`, since `⟨ i ⟩` must know of it: it checks its body twice, and the code must be the
same both times.

**Patterns.** A pattern is elaborated like any code, except that a name that isn't defined is a hole. A hole gets its type
where it is checked: under variables `ys`, for a `t`, `x` is code of a function from `ys` to `t`, and the hole is `$ x ys`.
`filled_hole` refuses a `t` with `hole` in it, because that is another hole's type, not known yet.

**Matching.** To match is to solve `p ≐ c`, with [`菌連/`](../../菌連). A hole is an unknown, called with its variables, which can't
have others of `p`'s. `%stuck` is for code that isn't known, and what it is called with: an equation that needs to know more
waits.

## How it works: compare.hypha

`same_code t m yes no a b` is for code `a` and `b` of type `t`: `yes` if it is written the same, `no` if it isn't and all of it is
known. `m` is the type of `yes` and `no`.

`same_rule` checks `some` and `none` like any use of them, whatever those are here. In [`same.hypha`](same.hypha) they are those
of `Maybe`.

## How it works: small.hypha

On the small checker, the value of `box t` is `t` as a tree of constructors, one for each way to write a term. So comparing code and matching it are
those of data, without 菌連. Variables are indices there (de Bruijn 1972), so a tree that is put into another stays as it is. What isn't known yet
is in the tree as it is, or under `fill`, if it is applied, and matching waits for it.

A name in a pattern stands for a function of the variables it can use (Miller 1991), and it is checked again with what was found for it. Types are left
out of the tree, but not where nothing else says them: the `λ (x : A) → b` in `(λ (x : A) → b) a` keeps its `A`, as a name for `a` is used at that
type.
