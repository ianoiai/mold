# Uμ

Data types from descriptions: a type is a value that lists its constructors, and one `μ` makes a type of any of them. After Dybjer
and Setzer (1999, and 2006 for families, whose indices are computed as here), and Chapman, Dagand, McBride and Morris (2010). It is a library in
[`U/Π/`](../Π), with no rules of its own.

    use "U/μ/μ.hypha"

    data List (A : U) : U
      | empty_list : List A
      | link : A → List A → List A

`data` is written as in `U/Π/`, and constructors and patterns are used as there. Here it writes the row, and is short for this, where `T` is a new name

    called T (or (ends ⋆) (field A (λ (x : A) → child ⊤ ⋆ (ends ⊤ ⋆))))

| | |
|---|---|
| `row D` | the row of `D`, which takes the parameters of `D` |
| `Row I` | a description of a family of types, with an index in `I` |
| `ends i` | nothing more, and what this makes has index `i` |
| `field A D` | an `A`, and then `D a`, which can depend on it |
| `child i D` | a value of the type itself, with index `i`, and then `D` |
| `every A f D` | only for [`ν`](../ν): a child with index `f a` for each `a : A`, and then `D` |
| `or D E` | the constructors of `D` and those of `E` |
| `called T D` | `D`, with a name: a type `T` that is only for this |
| `μ I D i` | the type |
| `ind I D P step` | induction, for all of them |
| `count` | how many constructors a value has: a function on all of them |

| File | |
|---|---|
| [`μ.hypha`](μ.hypha) | use this one |
| [`rows.hypha`](rows.hypha) | rows and `μ`, as a typed program |
| [`data.hypha`](data.hypha) | the notation |
| [`library.hypha`](library.hypha) | the same library at other levels |
| [`litmus.hypha`](litmus.hypha), [`litmus-levels.hypha`](litmus-levels.hypha) | examples that must hold |
| [`small.hypha`](small.hypha), [`litmus-small.hypha`](litmus-small.hypha) | the same on [the small checker](../Π/README.md#how-it-works-elaboratehypha), an experiment |

Every `data` makes a type of its own, and types and values are shown as those of `U/Π/`. Two rows without a name that are the same make
the same type. With `run`, values are still shown as what they are made of. What `data` writes has at least one constructor,
and a `child` can't be a function, as in `(ℕ → Tree) → Tree`. For what a row can't say, `use` a file with the `data` of `U/Π/`.

## How it works

The obvious `μ` has one constructor, which takes what `D` says about `μ D`. The checker can't see that this has no functions from `μ
D`, as it is what a function gives. So a value is split: `Shape I D` is all but the children, and `children I D s` lists their
indices, a `Place`. A `Tree` is then a value (`at i`), or as many children as a list says, in one `data` type:

    node : what isn't children → its children → a value
    none, more : no children, or one more

Like this all is in `U 0`, though rows are in `U 1`: what `Tree` is indexed by is small, and `D` is a parameter.
`data` that holds types is in a larger universe, and has a copy of `rows.hypha` there, where every level is larger by the same number (McBride 2002):
[`library.hypha`](library.hypha) makes one for each level that is asked for.

It leans on the checker knowing which constructors are possible: a value is always a `node`, and children `none` or `more`.

**The notation**, `data.hypha`. `described` first has the `data` of `U/Π/` read the lines in a scope of its own, which also checks
them, and takes from there what the constructors are. Rows, types and constructors are then made by calling the rules of `U/Π/`, so
each step is checked, as in LCF (Milner 1979). What is trusted is how a value or a variable that was checked before is written as an
expression: `as_expression` and `variables_of`.

| | |
|---|---|
| `these are the rows` | in `μ.hypha`: the names of this scope are the `library` |
| `open s n t` | `t` without its first `n` arguments, which are variables now |
| `index_type`, `index` | the indices as one: `⋆`, itself, or pairs |
| `row_of` | the row of a constructor. `is_child` says which arguments are children |
| `shape f k n xs` | the shape for constructor `k` of `n`, by `f`, which makes an expression or a pattern |
| `pattern_of`, `value_of` | what a constructor is in a pattern, and as a value |
| `like` | a constructor without its parameters: they are in the name of the type expected |

**Names.** `described` makes a type without constructors, such as `List A`, and puts it into the row with `called`. This is a label of
McBride and McKinna (2004): what a type is called is part of the type. So two types with the same constructors differ, and normal
code says how to show it. `made_by` has the constructors for a name. `type_seen`, `value_seen` and `row_seen` turn normal code into
what `U/Π/` would have for it, or leave it, if there is no name or something in it waits for a variable.

A constructor also is a definition, with its parameters, for where no type is known.
