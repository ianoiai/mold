# UΓ

Code with variables, in a context, as a library on [`U/□/`](../□); and ϝ with types.

| File | |
|---|---|
| [`Γ.hypha`](Γ.hypha) | use this one to write code that has variables, and operatives |
| [`demo.hypha`](demo.hypha) | examples of both |
| [`context.hypha`](context.hypha) | contexts, and code in them |
| [`operative.hypha`](operative.hypha) | the rules for `ϝ` and `⇝` |
| [`solver.hypha`](solver.hypha) | proofs of equations between sums and products |
| [`solver-demo.hypha`](solver-demo.hypha) | (x + y) (x + y) = x x + 2 x y + y y |
| [`bag.hypha`](bag.hypha) | lists of things to combine in any order |
| [`arithmetic.hypha`](arithmetic.hypha) | sums and products of numbers, and the laws of them that the solver needs |
| [`litmus.hypha`](litmus.hypha) | examples that must hold |
| [`litmus-solver.hypha`](litmus-solver.hypha) | those of the solver |
| [`small.hypha`](small.hypha), [`litmus-small.hypha`](litmus-small.hypha) | the same on [the small checker](../Π/README.md#how-it-works-elaboratehypha), an experiment |

    node spore/spore.mjs gen/hypha.vau U/Γ/demo.hypha

## Code with variables

`U/Γ/Γ.hypha` is a library on `U□`, with nothing the checker has to know. A context `Γ : Ctx` is code for the type of
its environments, so `$ Γ` is that type, and `Γ ⊢ A`, code for an `A` that uses `Γ`, is `□ ($ Γ → A)`. `eval` gives it
an environment, `subst` code for its variables, and `some` code for only the first of them, which is partial evaluation.
That these mean what they should holds by computing alone. A context has only variables of types in `U 0`.

This is contextual code (Nanevski, Pfenning and Pientka 2008). In [`context.hypha`](context.hypha), `subst Γ Δ A c r` is `c`
with code in `Δ` for all its variables, and `some Γ Δ A c r` is `c` with code for only some of them. The environment of more than
one variable is made of `And`, and that of none is `None`.

## ϝ with types

`A ⇝ B` is the type of an operative, which takes code for an `A` and the environment that is for, and gives a `B`:

    def twice : ℕ ⇝ ℕ = ϝ Γ (c : ℕ) r → ($ c r) + ($ c r)
    λ (x : ℕ) → twice (suc x)            // twice (box ℕ) (box (λ x → suc x)) x

In it, `c : Γ ⊢ A` is code, `r : $ Γ` the environment, and `$ c r` the operand's value. `f ($ c r)` passes the operand on
to another operative. Only the type of `f` says that `f a` is such a call, so an unknown function can't see its operand:
what Wand (1998) found of fexprs, that programs are equal only if written the same, is kept to operatives. The operand is code
as in `box`, `$` in it included, but the variables it mentions, and those their types mention, become the environment.
So their types must be in `U 0`, and an operand's type can't depend on one of them. A recursive call in an operand
is never known to be for something smaller.

What an operative gives can have a type that depends on what it gets, written `ϝ Γ (c : A) r ⇝ B`. In
`U/Γ/solver.hypha`, `prove (a ≟ b)` is a proof of `a ≡ b` if `a` and `b` are the same polynomial.

## Examples

These are from [`demo.hypha`](demo.hypha).

- `some (box ℕ) (box ℕ) ℕ (box (λ (x y : ℕ) → x + y)) (box 2)` is x + y with 2 for x. By `some_is_right`, what it means is what
  it meant, by computing alone.
- `count` says how often its operand says `+`, which no function could tell.
- `twice` uses its operand's value, and `both` passes its operand on.
- `with_three` takes an operative, which is a value like any other, and its type says how to call it.

## How it works: operative.hypha

| | |
|---|---|
| `ϝ Γ (c : A) r → b` | an operative: `Γ` is the context, `c : Γ ⊢ A` is code, and `r : $ Γ` is the environment, so `$ c r : A` |
| `ϝ Γ (c : A) r ⇝ B` | its type. `B` can depend on all three |
| `A ⇝ B` | the same, if it doesn't |
| `f a` | `f Γ (box (λ r → a)) r`, where `Γ` is the variables that `a` uses |

An operative is a function under another type, `["⇝", A, that function's type]`, and only its type says how to call it. So an
unknown `f : A → B` can't see its operand, and in `λ x → f x` the operand is `x`, whatever that will be.

`Γ` is code for a `U 0`, and `A` is outside it, so an operand can't use a variable whose type is in a larger universe, nor have a
type that depends on a variable in it. And the size of what an operand computes isn't known to the termination check.

**Calls.** The code of an operand can use what is defined at the top, and in `$` anything, like in `box`. The other variables it
mentions, and those their types mention, become the environment. One variable is its own environment, and `x`, `y` ... are
`and x (and y ...)`.

| | |
|---|---|
| `variables s c` | the variables of `s` in `c`, but for those in a `$` |
| `settled s c` | `c`, where a variable that a pattern has decided is replaced by what it was decided to be |
| `captured s c done` | a `captive` for each variable in `c`, after those that its type mentions |
| `projections here G r done` | renamings of the variables `G`, to code for each from `r` |
| `bound_in p n` | code for a `Π` of `n` variables, as a list: the variables, and what is under them |
| `operative_code a xs` | the type as code to print; `xs` is what is `printed` |

## How it works: the solver

`prove (a ≟ b)` is a proof of `a ≡ b`, if the two are the same polynomial. It works by reflection, and is an ordinary operative,
so nothing needs to trust it: only what it gives is checked.

A polynomial is a bag of terms, and a term is a bag of factors, which are code for anything else. In
[`bag.hypha`](bag.hypha), a `Bag R E` says how to combine things `E`, and what one means: a number, for each `r : R`.
`alike` tells whether two lists come to the same. `Without R E B x l` is `l` without `x`, if something that means `x` is in it.

In [`solver.hypha`](solver.hypha):

| | |
|---|---|
| `Flat Γ c m k` | the polynomial of `c m + k`, which `flatten` finds |
| `Each Γ a l k` | `a` times every term of `l`, and `k` |
| `Answer Γ` | what there is to say about an equation in `Γ`: a proof for every environment, or nothing |

In [`arithmetic.hypha`](arithmetic.hypha), `times_sum` is for (a + b) c, and `sum_times` for
a (b + c). `suc_law`, `plus_law`, `each_law` and `times_law`, at the end, are what turning code into a polynomial comes to.
