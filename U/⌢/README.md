# U⌢

[`U/Π/`](../Π) with bridges: from a definition, how it relates its results if its arguments are related.
That programs do is Reynolds's (1983), and theorems from their types are Wadler's (1989). That a dependently typed program can be
translated into the proof is from Bernardy, Jansson and Paterson (2010), and as a command, from Keller and Lasson (2012).

| | |
|---|---|
| `bridge x y` | defines `x'`, the bridge from `x` to itself, and those of all that `x` uses; then the same for `y` |
| `rel a` | the same for an expression, which can have variables |
| `Br A` | the relation of bridges in `A`: `Br A a b` is the type of those from `a` to `b` |

| File | |
|---|---|
| [`⌢.hypha`](⌢.hypha) | use this one |
| [`bridge.hypha`](bridge.hypha) | the translation, and the notation |
| [`core.hypha`](core.hypha) | a checker for code that something else has written |
| [`fibrant.hypha`](fibrant.hypha) | bridges between types that can be crossed |
| [`litmus.hypha`](litmus.hypha) | examples that must hold |
| [`litmus-fibrant.hypha`](litmus-fibrant.hypha) | those for `fibrant.hypha` |
| [`closed.hypha`](closed.hypha), [`litmus-closures.hypha`](litmus-closures.hypha) | `closed x` is the normal form of `x` by [closures](../Π/README.md), compared with the usual one |
| [`small.hypha`](small.hypha) | the proof in `fibrant/`, by [the small checker](../Π/README.md) |
| [`related.hypha`](related.hypha), [`litmus-related.hypha`](litmus-related.hypha) | a definition with bridges of a variable, used from another file |

## What a bridge is

| | `Br A a b` |
|---|---|
| `U n` | a relation, `a → b → U n` |
| `Π (x : A) → B` | what takes any `x`, `y` and a bridge between them to one from `a x` to `b y` |
| a data type `D` | `D' a b`: a data type with the same constructors, where each argument is there three times |

So for a function `f : Π (A : U 0) → A → A`, `bridge f` gives

    f' : Π (A B : U 0) (R : A → B → U 0) (x : A) (y : B) → R x y → R (f A x) (f B y)

whatever `f` is. For a relation of one's choice, that is a theorem about `f`. In [`litmus.hypha`](litmus.hypha), `rev'` with the graph of `f`
says that `rev` and `map f` can change places. And `client'`, for a program that can use a counter of any type, says that it
can't tell a number from a list of that length (Mitchell 1986).

What is made is a definition like any other, so it has a bridge too: `rev''` is about squares.

## Variables

`rel x` for a variable `x : A` is something in `Br A x x` that nothing more is known of. Once `x` has a value it computes, so theorems from types also hold for a
function that one is given:

    def f (g : Π (A : U 0) → A → A) (A : U 0) (a : A) : Same A (g A a) a
      = (rel g) A A (λ (x y : A) → Same A x a) a a (this A a)

This is parametricity from within, as in Bernardy, Coquand and Moulin (2015). `rel (rel x)` is a bridge from `rel x` to itself, and so on. Squares can't be flipped, as
they can in Altenkirch, Chamoun, Kaposi and Shulman (2024): a bridge between two types is a function here, so nothing says how a square in an unknown type is flipped.
For `rel (rel n)` with a number `n`, `bridge ℕ'` too.

What `x` becomes must have a bridge, so `bridge` it if it is a definition. That is found out when it computes, not before. `bridge` something in one place
only, if files that use each other need it: two bridges of ℕ are two data types.

## Fibrant types

In Shulman's Narya, `isFib` is codata that is only seen along a bridge (2025): then one can go from one type to the other and back, and is related to where one gets.
[`fibrant.hypha`](fibrant.hypha) has that for one dimension, as `isFib' A B R` for a relation `R`:

| | |
|---|---|
| `trr`, `trl` | go right and left |
| `liftr`, `liftl` | one is related to where one gets |
| `samel`, `samer` | which is the only one, up to a bridge |
| `joinl`, `joinr` | a bridge in `A` or `B` can be joined to one in `R` |

It is codata as in [`U/ν/`](../ν), so it is no new rule. `maps` gives it for functions, `pairs` for pairs, `numbers` for ℕ. `from_inverses` is univalence: functions there
and back between two types give a relation that can be crossed, and by `maps` so do functions on those types.

In all of `isFib`, the last four of these follow from a line that says that `R a b` is fibrant too, for squares and so on. Here they are lines of their own, and nothing is said
about bridges between bridges. So this is what is true for sets.

[`fibrant/`](fibrant) has all of it, for a relation between families of types over a context, by recursion on how many bridges further it goes: `Fib R n`.
[`theorem.hypha`](fibrant/theorem.hypha) proves for every `n` that functions which take what is related to what is related are fibrant, if what they take is so for one
bridge more, and what they give for as many. [`numbers.hypha`](fibrant/numbers.hypha) runs that for ℕ → ℕ.

| | |
|---|---|
| `shapes`, `fibrant`, `along` | bridges with points over their ends, `Fib`, and what holds along a map |
| `cube` | functions between a bridge's ends are three times functions, so by recursion they are fibrant |
| `between`, `across-functions` | with that, bridges between what relates two functions are |
| `turned`, `along-functions` | and so are those from what one function does to what the other does, with a cube turned around |
| `same`, `retract`, `retracts` | what is there and back in a fibrant relation is fibrant, which puts arguments in another order |
| `moves` | going right and left, and that one is related to where one gets |

It takes 40 seconds to check, which `./check` does. Agar draws these files without running them.

## How it works

**Translation.** `related` takes the code of a term to that of its bridge. A variable becomes three, a function takes three arguments, and
a call gives them: `f a` is `f' a a a'`. A type becomes a relation. What it is for a type is up to the former, as one more answer:
`bridge`, which gets each argument of the type three times. So far only `Π` has one.

**What is checked.** What the translation gives is code without types. `checked` finds them again, with the rules of `U/Π/`, and
data types and cases go through the same checks as those one writes. So a mistake in `related` can be refused, but not believed.

**What is trusted.** For variables, two things are: that `x` has a bridge to itself, and that the translation is right when `x` gets a value, as `reflection` then
makes the bridge of that value without a check. What one writes is still checked, with `rel x` as another variable.

**Values.** `reflected A x` is the code of `rel x`. With a value for `x`, `reflection` makes its bridge from its parts where it can: a type or
constructor gives its own bridge those of its arguments, and `bridges_between` has functions and universes. So little is written out. The rest,
functions above all, is read as code and translated, but only when somebody calls the bridge (`when_called`). What has a name, as in
`U/Π/gaps.hypha`, has a bridge with a name. A bridge that nobody made is an error only where it is needed (`missing`). For what is still unknown in it, `with_values` has a
bridge again, by its type in `typings`. A bridge that was made in another file is found by `homes`, and so is what else `x` has become that `reflection`'s own file doesn't have (`evaluate_anywhere`).

**Cases.** Each clause is translated by itself: a pattern becomes two `_` and a pattern for the bridge between them. A variable in a later
clause can be for all that earlier ones left over, but its bridge must say which constructor that is. So `split_by` takes it apart.

## What is left out

- Flipping squares, and `bridge` for a definition that has `rel` of a variable in it.
- There are none for `≡`, `□`, `÷`, `⇝`, `ν` and quotients, nor for `coe`, which looks at how types are made. All are refused.
- Relations aren't types: a bridge between two types is a function, and nothing makes a type of it.
