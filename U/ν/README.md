# Uν

Codata from the rows of [`U/μ/`](../μ): a type that is known by what its values say, such as a stream by its first element and
the rest. `μ` makes a type of a row by what its values are made of, and `ν` by what can be seen of them (Hagino 1987).

| | |
|---|---|
| `codata D ...:` | a type, by its observations: see below |
| `codef f : S → D ...` | a function to codata, by what each observation says of its result |
| `row D` | the row at each index |
| `ν I D i` | the type at index `i`, where `D i` is its row |
| `out I D i x` | all there is to see of `x`: a `Step`, with a `ν` for each child |
| `going_on I D S f i s` | what `f` says about the state `s`, and about each state after it. What comes next is `again s`, or `there x` for a value |

| File | |
|---|---|
| [`ν.hypha`](ν.hypha) | use this one. It also has the `data` of `U/μ/` |
| [`observe.hypha`](observe.hypha) | `ν`, as a typed program |
| [`final.hypha`](final.hypha) | the one rule that `ν` needs |
| [`codata.hypha`](codata.hypha) | the notation |
| [`litmus.hypha`](litmus.hypha) | examples that must hold |
| [`given-streams.hypha`](given-streams.hypha), [`litmus-given.hypha`](litmus-given.hypha) | codata in a file where something is given, which can be larger elsewhere |
| [`small.hypha`](small.hypha), [`litmus-small.hypha`](litmus-small.hypha) | the same on [the small checker](../Π/README.md#how-it-works-elaboratehypha), an experiment |

## Codata

    codata Machine (A B : U) : U
      | says : Machine A B → B
      | next : Machine A B → A → Machine A B

    codef sum : ℕ → Machine ℕ ℕ
      | (says (sum n)) = n
      | (next (sum n) a) = sum (n + a)

    says (next (next (sum 0) 3) 4)      7

An observation gives a type that isn't about `Machine`, the type itself, or a function to it. The parameters are left out where the
value is known: `first s` is `first A s`.

The lines of `codef` are copatterns (Abel, Pientka, Thibodeau and Setzer 2013), but simpler. A line that gives the type itself is a
call of the function, with its parameters: `(rest (map s)) = map A B f (rest s)`. So its arguments are a state, and there is
always a next one: nothing here needs a check that it goes on. The parameters stay as they are: what changes is given after the colon. It can also be a value that is there already, without the function in it:

    codef before (A : U) : A → Stream A → Stream A
      | (first (before a s)) = a
      | (rest (before a s)) = s

This is called an apomorphism (Vene and Uustalu 1998). `rest (before A a s)` is `s` itself, not only a stream that says the same. What the function takes can be by cases.

A type can have indices, and an observation can ask for a value at only some of them:

    codata Stack (A : U) : ℕ → U
      | peek : Π (n : ℕ) → Stack A (suc n) → A
      | pop : Π (n : ℕ) → Stack A (suc n) → Stack A n
      | push : Π (n : ℕ) → Stack A n → A → Stack A (suc n)

    codef stack (A : U) : Π (n : ℕ) → Vec A n → Stack A n
      | (peek _ (stack _ (cons _ x xs))) = x
      | (pop _ (stack _ (cons n x xs))) = stack A n xs
      | (push _ (stack n xs) x) = stack A (suc n) (cons n x xs)

So `peek 0 (stack ℕ 0 nil)` is not a program, and `stack` needs no line for it. What comes before the value, here `n`, is given each time.
In a pattern `_` will do for it, if the arguments of `stack` already say it.

An index can be a type:

    codata Keeps : U → U
      | go : Π (A : U) → Keeps A → A → A
      | up : Π (A : U) → Keeps A → Keeps (ℕ → A)

    codef keeps : Π (A : U) → Keeps A
      | (go _ (keeps A) a) = a
      | (up _ (keeps A)) = keeps (ℕ → A)

An observation of a `Keeps` can't take another type than the index: that would be a function from all of `U 0`, which is too big for what is in
`U 0`. So here the index has to be a name of its own, and `_` in the patterns. There can be more, as two types and a relation between them:
`Rel` in [`litmus.hypha`](litmus.hypha).

The type of a line can be about what an earlier line sees of the same value:

    codata Asks (Q : U) (R : Q → U) : U
      | ask : Asks Q R → Q
      | told : Π (p : Asks Q R) → R (ask p) → Asks Q R

This is a program that asks, and takes an answer that fits (Hancock and Setzer 2000). `Monoid` in [`litmus.hypha`](litmus.hypha) has
operations and then their laws. Only a line that gives something else can be used like this, not one that gives the type itself, such as
`told`: a row says nothing about a child but its index.

Two values are equal if they are made alike, so not if they only say the same. That can be said as codata, `Alike` in
[`litmus.hypha`](litmus.hypha): a proof about two streams, by its own observations (as in Park 1981). `out` is all one can do with a value:
`unfold` is not a pattern.

## Bridges, in the small checker

There `bridge Stream` makes codata again. A `Stream' A B R s t` is known by what it says of `first s` and `first t`, and of `rest s` and `rest t`, so
it is a bisimulation (Park 1981), and a proof of one is a `codef`:

    def next (n m : ℕ) : U = Same ℕ (suc n) m
    codef by_one : Π (n : ℕ) → Stream' ℕ ℕ next (from n) (from (suc n))
      | (first' _ _ (by_one n)) = this
      | (rest' _ _ (by_one n)) = by_one (suc n)

A codef's bridge takes related states to related values, which gives the free theorem of `map` (Wadler 1989) in a line: see
[`litmus-bridges.hypha`](litmus-bridges.hypha). Today's checker has no bridge for `ν`. As an observation is a function by cases and a codef a
way to make a value, both had their bridges already, and only the names had to be tied together.

## How it works

**A step.** `Kids I X D s` has an `X i` for each child in the row, and a function for `every A f D`, which is a child for each `a : A`.
`Step I D X i` is a shape with those. `after` changes the children. So `out (unfold S V v f i s)` is `f i s`, with `unfold S V v f` on the
states in it, and `v` on what is `there`. In all that is written that is `V = ν I D`, and `v` gives it back. `unfold` can't take a `ν` right away, as nothing
says that `Step` only gives them out. Rows can say `every` for `ν`, but a `μ` of such a row has no values there.

**The rule.** `ν` is a `data` type with the constructor `unfold`, and `out` a function by cases. Only one thing isn't as usual:
`unfold` holds the type `S` of the states, which is too big for a type in `U 0`. A state can even hold types, as that of `keeps` does, so `S i` is in `U 1`,
and children are held in a `Both`, a pair that is as big. `final data` allows that, and after `sealed`
nothing can take `unfold` apart but `out`, which never says what `S` is. If anything could, `U 0` would contain itself. `sealed` also makes
sure that two `unfold`s are never taken to have equal states because they are equal. Both only work once, for `ν`.

This is trusted, as sets have such a type: a value is the same as all that `out` says of it, again and again, which is no
bigger than the row (Aczel and Mendler 1989). Without the rule, `ν` would be in `U 1`, and there would be no stream of streams.

**Other levels.** `codata` can be as large as it has to, as with `Stream U`. Then its row, `ν` and all else from `observe.hypha` and `rows.hypha` are
at that level too: [`library.hypha`](../μ/library.hypha) reads both files again with every level larger by the same number, as in McBride's "crude but effective
stratification" (2002). The rule above is right for such a copy, as it is for the first one. It wouldn't be if each level was chosen alone: a small `ν` with
a large row could hold all small types. So these names only have one level between them.

**Indices.** `ν` takes a row for each index `i`. Every row has all the observations, and what is asked at `suc n` becomes a function that also takes why: a
`Same ℕ (suc n) i`. This is Henry Ford's choice of index: any, as long as it is `suc n` (named by McBride 1999). The function for an
observation gives `this`, so one never sees it. A row can't hold a function that takes types. So if what is asked is at any
type `A`, then that is read from `i`: `in_index` finds which part of it, and `A` is `skipped`. If all of `i` is found like that, there is no `Same`. With
more than one index, `split` waits until the parts of `i` are known, so a row is written with a variable for each, and not taken apart before. `Same` is in `U 0` for things of any size, since `this` holds nothing. That goes with the rest of `U/Π/`, where proofs that
two things are the same are all equal (K), and not with univalence.

**Earlier lines.** In a row, what follows a `field A D` depends on its `a : A`. So the type of a line is first read with `ask` as a variable,
its `stands_as`, and then with a meaning for it: in the row, that `a`; for the observation, what `ask` finds in the same step; and
for `codef`, what its line for `ask` says.

**The notation.** `codata` makes a row, reading each line as `observed`, and a function for each, by its `observer`. `codef` makes a
function of the state for each observation, by the cases of `U/Π/`, as a `helper`, and gives them to `unfold`. The state is what the
function takes, as pairs, and with indices also why that is at this one: `this` in the cases rules out what can't be.
An observation without its parameters has the type `"observer"`, a former that only knows how to `apply` it.
