# Uν

Codata from the rows of [`U/μ/`](../μ): a type that is known by what its values say, such as a stream by its first element and
the rest. `μ` makes a type of a row by what its values are made of, and `ν` by what can be seen of them (Hagino 1987).

| | |
|---|---|
| `codata D ...:` | a type, by its observations: see below |
| `codef f : S → D ...` | a function to codata, by what each observation says of its result |
| `row D` | the row, as for `data` |
| `ν I D i` | the type of a row `D`, at index `i` |
| `out I D i x` | all there is to see of `x`: a `Step`, with a `ν` for each child |
| `unfold S f i s` | what `f` says about the state `s`, and about each state after it |
| `from D S f s` | the same without an index |

| File | |
|---|---|
| [`ν.hypha`](ν.hypha) | use this one. It also has the `data` of `U/μ/` |
| [`observe.hypha`](observe.hypha) | `ν`, as a typed program |
| [`final.hypha`](final.hypha) | the one rule that `ν` needs |
| [`codata.hypha`](codata.hypha) | the notation |
| [`litmus.hypha`](litmus.hypha) | examples that must hold |

## Codata

    codata Machine (A B : U 0) : U 0
      | says : Machine A B → B
      | next : Machine A B → A → Machine A B

    codef sum : ℕ → Machine ℕ ℕ
      | (says (sum n)) = n
      | (next (sum n) a) = sum (n + a)

    says (next (next (sum 0) 3) 4)      7

An observation gives a type that isn't about `Machine`, the type itself, or a function to it. The parameters are left out where the
value is known: `first s` is `first A s`.

The lines of `codef` are copatterns (Abel, Pientka, Thibodeau and Setzer 2013), but simpler. A line that gives the type itself must be a
call of the function, with its parameters: `(rest (map s)) = map A B f (rest s)`. So its arguments are a state, and there is
always a next one: nothing here needs a check that it goes on. What the function takes can be by cases.

Codata has no indices here, though `ν` does. Two values are equal if they are made alike, so not if they only say the same. `out`
is all one can do with one: `unfold` is not a pattern.

## How it works

**A step.** `Kids I X D s` has an `X i` for each child in the row, and a function for `every A f D`, which is a child for each `a : A`.
`Step I D X i` is a shape with those. `after` changes the children. So `out (unfold S f i s)` is `f i s`, with `unfold S f` on the
states in it. Rows can say `every` for `ν`, but a `μ` of such a row has no values there.

**The rule.** `ν` is a `data` type with the constructor `unfold`, and `out` a function by cases. Only one thing isn't as usual:
`unfold` holds the type `S` of the states, which is too big for a type in `U 0`. `final data` allows that, and after `sealed`
nothing can take `unfold` apart but `out`, which never says what `S` is. If anything could, `U 0` would contain itself. `sealed` also makes
sure that two `unfold`s are never taken to have equal states because they are equal. Both only work once, for `ν`.

This is trusted, as sets have such a type: a value is the same as all that `out` says of it, again and again, which is no
bigger than the row (Aczel and Mendler 1989). Without the rule, `ν` would be in `U 1`, and there would be no stream of streams.

**The notation.** `codata` makes a row, with `observation_of` each line, and a function for each. `codef` makes a function of the state
for each observation, by the cases of `U/Π/`, as a `helper`, and gives them to `from`. The state is `⋆`, the argument, or pairs.
An observation without its parameters has the type `"observer"`, a former that only knows how to `apply` it.
