# fruiting

Rewrites trees once into S-expressions, for any language described by a scope. [`fruiting.myc`](fruiting.myc) is all there is, and
[`hypha/language.myc`](../hypha/language.myc) shows how a language supplies its keywords.

## Scopes

A scope is an environment that says what each name means while rewriting:

| | |
|---|---|
| `(variable)` | an ordinary name |
| an operative | a keyword: takes `(terms scope)`, returns `(expression . unused terms)` |
| `(%declaration . f)` | `f` takes `(terms scope)`, declares, and returns a function finishing the job, whose result is a list of expressions, each a line of its own |

Some names are hooks:

| | |
|---|---|
| `%apply` | a function of `(function argument scope)`, which makes the expressions for calls |
| `%literal` | of `(value scope)`, for numbers and strings |
| `%line` | of `(expression scope)`: changes a line that is just an expression |
| `%unbound` | a keyword for names that aren't bound |

`%values` is an environment for running code while rewriting. Fruiting itself only writes calls, `(%list x ...)` for brackets, and
`((%λ () x ...))` for a block. Names starting with `%` can't be spelled in a source file, so they never clash with a program's own.

## How it works

**Terms.** `expression` rewrites a group's terms, all of them. `fruit` rewrites as much as it can, where `last` is the operator
waiting for this operand, or `#f`. A keyword may use both sides as an infix operator, with terms already rewritten; `infix` calls it
with the rest.

**Operators.** `ask` is the grammar's verdict on two operators, remembered by both names until its facts change. The same names
can still mean different things, so `recall` compares what they mean. `add-facts` adds each fact once, however many files it
comes through. By `declared?`, keywords are operators only if a fact says so.

**Blocks and files.**

| | |
|---|---|
| `stage` | declare everything first, then rewrite in order |
| `record` | a file keeps its expressions so far, the last one first |
| `scoped` | lines in a scope of their own |
| `split` | `(terms before the mark or a block . the rest)` |
| `new-scope` | a scope for one file, on top of a language |

A file's own records, such as its line, facts, rule and memo, are read with `get` and `set`.
