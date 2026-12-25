# mycelium

The notation: text to trees, after Rhombus's shrubbery (Flatt and others 2023), and trees to S-expressions, so ϝ can be written
in it.

| File | |
|---|---|
| [`mycelium.myc`](mycelium.myc) | the parser, which is written in the notation and rewrites itself |
| [`rewrite.vau`](rewrite.vau) | Mycelium to S-expressions, by Mycelium |
| [`operator-lines.myc`](operator-lines.myc) | an extension: an indented operator continues the group |

    node digamma/digamma.mjs mycelium/rewrite.vau file.myc > gen/file.vau

A tree is an atom or `(parens group ...)`, `(brackets group ...)`, `(block group ...)`, `(alts block ...)`; a group is
`(#%group line term ...)`.

A line `syntax "operator-lines.myc"` extends the grammar for the rest of its block.

After a block on the line of its group, alternatives can follow below, as in Rhombus: `def f : A` and then `| x = a`.

`x.f`, without spaces, is `(f x)`: the parser makes that tree, so it works in any language in this notation.

## How it works

**Tokens.** Each knows how to find the next. A character is a string, and a set of them is a string of ranges: the first and the
last of each. `past-string` goes on from after the first `"`, if there is another. Colons at the end of an operator are tokens of
their own; `before-colons` finds where they start. `new-lines` gives the line, and where it starts, after moving from `i` to `j`.
`touching?` tells whether a token touches the one before it.

**Grammar.** It is a table, an environment, from token to rule. A rule is `'end`, `'separator`, or `(terms . joins?)`: `terms`
parses from its token to the end of the group, and `joins?` says whether it may start a line without ending the group. A context
is `(table column end?)`. Every parser takes a token and a context, and returns `(result . next token)`.

| | |
|---|---|
| `groups` | groups that are all at one column, right of `min` |
| `more` | the rest of a group |
| `then-more` | the term `x`, and the rest |
| `field?` | is this the dot of `x.f`? |
| `alts` | alternatives: inline, or each at column `at` |
| `outer` | does a bar belong outside the alternative at this column? |
| `with` | a table extended by `(token rule)` pairs |
| `learn` | does what a `syntax` line says |

**Words.** For ϝ, atoms that touch, such as `match-at`, `#t` or `'x`, are read as one.

**Trees to S-expressions.** `lower` rewrites a tree, and `elements` the terms of a group.

**Files.** `current-file` is the one being parsed; names in it are relative to it. `load-mycelium` runs a Mycelium file of ϝ in its own
environment.
