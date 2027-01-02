# fruiting

Rewrites trees once into S-expressions, for any language described by a scope. [`fruiting.hypha`](fruiting.hypha) is all there is, and
[`hypha/language.hypha`](../hypha/language.hypha) shows how a language supplies its keywords. [`litmus.hypha`](litmus.hypha) has a tiny one.

## Scopes

A scope is an environment that says what each name means while rewriting:

| | |
|---|---|
| `["variable"]` | an ordinary name |
| a function | a keyword: takes a scope and terms, returns `[expression, unused terms]` |
| `(%declaration . f)` | `f` takes a scope and terms, declares, and returns a function finishing the job, whose result is a list of expressions, each a line of its own |

Some names are hooks:

| | |
|---|---|
| `%dot`, `%member` | a function of the scope and the group of `x.f`, which gives its expression or ⊥ for `(f x)`, and one of the scope, a module and ⊥, for the module alone |
| `%apply` | a function of the scope, a function and its argument, which makes the expressions for calls |
| `%literal` | of the scope and a value, for numbers and strings |
| `%line` | of the scope and an expression: changes a line that is just an expression |
| `%unbound` | a keyword for names that aren't bound |

`%values` is an environment for running code while rewriting. Fruiting itself only writes calls, `(%list x ...)` for brackets, and
`((%λ () x ...))` for a block. Names starting with `%` can't be spelled in a source file, so they never clash with a program's own.

What a name means is an object, and `same` and `agree` ask whether it is that one: two variables are equal, but not `identical`.

## How it works

**Terms.** `expression` rewrites a group's terms, all of them. `fruit` rewrites as much as it can, where `last` is the operator
waiting for this operand, or `⊥`; that is `fruit_after`. A keyword may use both sides as an infix operator, with terms already rewritten; `infix` calls it
with the rest.

**Grammar.** Calls and operators are read by code that [`菌連/phrases.hypha`](../菌連/phrases.hypha) makes from its grammar, with the keyword `grown`. `combined`
says what a tree means, and `stopped` what happens at a term that doesn't go on.

**Operators.** `ask` is the grammar's verdict on two operators, remembered by both names until its facts change. The same names
can still mean different things, so what they mean is compared too. `add_facts` adds each fact once, however many files it
comes through. Keywords are operators only if a fact says so.

`allows s what last next` says whether an operand of `last` `"takes"` the operator `next`, or `"stops"` before it, and
if the word `next` `"stands"` for itself after `last`. `⊥` is no operator, and `[]` is what is between a function and its argument.

**Blocks and files.**

| | |
|---|---|
| `stage` | declare everything first, then rewrite in order |
| `record_code` | a file keeps its expressions so far, the last one first |
| `scoped` | lines in a scope of their own |
| `lines_in` | a line rewritten to `(%begin ...)` is as many lines, as `begin` is at the top in Scheme (R5RS 1998) |
| `split_at` | `[terms before the mark or a block, the rest]` |
| `new_scope` | a scope for one file, on top of a language |

A file's own records, such as its line, facts, rule and memo, are read with `get` and `set`. The memo has what the rule
said of two terms. It isn't one of `hypha/memo.hypha`, as its questions are the same if the names mean the same thing here, not if they are
equal as values: a parameter called `+` is no operator.
