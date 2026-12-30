# U⌢

[`U/Π/`](../Π) with bridges, for what is defined at the top: from a definition, how it relates its results if its arguments are related.
That programs do is Reynolds's (1983), and theorems from their types are Wadler's (1989). That a dependently typed program can be
translated into the proof is from Bernardy, Jansson and Paterson (2010), and as a command, from Keller and Lasson (2012).

| | |
|---|---|
| `bridge x` | defines `x'`, the bridge from `x` to itself, and those of all that `x` uses |
| `rel a` | the same for an expression |
| `Br A a b` | the type of bridges from `a` to `b`, for `a b : A` |

| File | |
|---|---|
| [`⌢.hypha`](⌢.hypha) | use this one |
| [`bridge.hypha`](bridge.hypha) | the translation, and the notation |
| [`core.hypha`](core.hypha) | a checker for code that something else has written |
| [`fibrant.hypha`](fibrant.hypha) | bridges between types that can be crossed |
| [`litmus.hypha`](litmus.hypha) | examples that must hold |
| [`litmus-fibrant.hypha`](litmus-fibrant.hypha) | those for `fibrant.hypha` |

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

## Fibrant types

In Shulman's Narya, `isFib` is codata that is only seen along a bridge (2025): then one can go from one type to the other and back, and is related to where one gets.
[`fibrant.hypha`](fibrant.hypha) has that much of it, as `isFib' A B R` for a relation `R`: `trr` and `trl` go right and left, `liftr` and `liftl` say how that is related. It is
codata as in [`U/ν/`](../ν), so there is no new rule. ℕ has it, pairs do if their sides do, and `from_inverses` gives it for functions there and back, which is
one way of univalence.

This is not all of `isFib`. That also says that `R a b` is fibrant, for squares and so on. Functions need that, and the bridge of a function that is only a
variable, where `bridge` is for what is defined at the top.

## How it works

**Translation.** `related` takes the code of a term to that of its bridge. A variable becomes three, a function takes three arguments, and
a call gives them: `f a` is `f' a a a'`. A type becomes a relation. What it is for a type is up to the former, as one more answer:
`bridge`, which gets each argument of the type three times. So far only `Π` has one.

**Nothing is trusted.** What the translation gives is code without types. `checked` finds them again, with the rules of `U/Π/`, and
data types and cases go through the same checks as those one writes. So a mistake in `related` can be refused, but not believed.

**Cases.** Each clause is translated by itself: a pattern becomes two `_` and a pattern for the bridge between them. A variable in a later
clause can be for all that earlier ones left over, but its bridge must say which constructor that is. So `split_by` takes it apart.

## What is left out

- `rel` and the `A` of `Br` can't use variables, as Narya's external parametricity can't. This needs no new rule, and no symmetry of squares.
- There are none for `≡`, `□`, `÷`, `⇝`, `ν` and quotients, nor for `coe`, which looks at how types are made. All are refused.
- Relations aren't types: a bridge between two types is a function, and nothing makes a type of it.
