# mycelium

The notation: text to trees, after Rhombus's shrubbery (Flatt and others 2023).

| File | |
|---|---|
| [`mycelium.hypha`](mycelium.hypha) | the parser, which is written in the notation |
| [`operator-lines.hypha`](operator-lines.hypha) | an extension: an indented operator continues the group |

A tree is an atom or `(parens group ...)`, `(brackets group ...)`, `(braces group ...)`, `(block group ...)`, `(alts block ...)`; a group is
`(#%group line term ...)`.

A line `syntax "operator-lines.hypha"` extends the grammar for the rest of its block.

After a block on the line of its group, alternatives can follow below, as in Rhombus: `def f : A` and then `| x = a`.

`x.f`, without spaces, is `(f x)`: the parser makes that tree, so it works in any language in this notation. Its group starts with
`#%dot`, not `#%group`, for a language where a dot can be more, as `m.x` is in hypha.

## How it works

**Tokens.** Each knows how to find the next. A character is a string, and a set of them is a string of ranges: the first and the
last of each. `past_string` goes on from after the first `"`, if there is another. Colons at the end of an operator are tokens of
their own; `before_colons` finds where they start. What is `alone_always` is a token by itself, and no operator. `new_lines` gives the line, and where it starts, after moving from `i` to `j`.

**Grammar.** It is a table, an environment, from token to rule. That is `"end"`, `"separator"`, or a `rule`: `terms_of` parses from
its token to the end of the group, and `goes_on` says whether it may start a line without ending the group. Every parser takes a
token and its `place`: the table, the column that the group starts at, and `stops`, which says whether a token ends it from
outside, as the next bar does for an alternative. It returns `[result, next token]`.

| | |
|---|---|
| `groups` | groups that are all at one column, right of `least` |
| `more` | the rest of a group |
| `then_more` | the term `x`, and the rest |
| `is_field` | is this the dot of `x.f`? |
| `alts` | alternatives: inline, or each at column `at` |
| `extended` | a table with more pairs of a token and its rule |
| `learnt` | the table after a group, which may be a `syntax` line |

**Files.** `reading` has the `file` that is parsed, as names in it are relative to it, and `load`, which is how to get an extension.
Hypha sets it, so the parser knows nothing of modules.
