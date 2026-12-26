# Uμ

Data types from descriptions: a type is a value that lists its constructors, and one `μ` makes a type of any of them. After Dybjer
and Setzer (1999, and 2006 for families, whose indices are computed as here), and Chapman, Dagand, McBride and Morris (2010). It is a library in
[`U/Π/`](../Π), with no rules of its own.

| | |
|---|---|
| `Row I` | a description of a family of types, with an index in `I` |
| `ends i` | nothing more, and what this makes has index `i` |
| `field A D` | an `A`, and then `D a`, which can depend on it |
| `child i D` | a value of the type itself, with index `i`, and then `D` |
| `or D E` | the constructors of `D` and those of `E` |
| `μ I D i` | the type |
| `ind I D P step` | induction, for all of them |
| `count` | how many constructors a value has: a function on all of them |

| File | |
|---|---|
| [`μ.hypha`](μ.hypha) | use this one |
| [`litmus.hypha`](litmus.hypha) | examples that must hold: numbers, lists and `Vec` |

    def List_row (A : U 0) : Row ⊤ = or (ends ⋆) (field A (λ (x : A) → child ⊤ ⋆ (ends ⊤ ⋆)))
    def List (A : U 0) : U 0 = μ ⊤ (List_row A) ⋆

Two types with the same row are the same type. A `child` can't be a function, as in `(ℕ → Tree) → Tree`.

## How it works

The obvious `μ` has one constructor, which takes what `D` says about `μ D`. The checker can't see that this has no functions from `μ
D`, as it is what a function gives. So a value is split: `Shape I D` is all but the children, and `children I D s` lists their
indices, a `Place`. A `Tree` is then a value (`at i`), or as many children as a list says, in one `data` type:

    node : what isn't children → its children → a value
    none, more : no children, or one more

Like this all is in `U 0`, though rows are in `U 1`: what `Tree` is indexed by is small, and `D` is a parameter.

It leans on the checker knowing which constructors are possible: a value is always a `node`, and children `none` or `more`. It
doesn't look inside a `Shape` for that, so a function on `Vec A (s n)` needs a case for the empty one: `first` in the examples gives a
`⊤` there.
