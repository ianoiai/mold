# mold

Mycelium, a small notation after Rhombus's shrubbery, and hypha, a language in it,
hosted on ϝ: operatives, first-class environments and shift/reset.

| Directory | Contents |
|---|---|
| `digamma/` | the ϝ interpreter: the only JavaScript, and it reads only S-expressions |
| `mycelium/` | the notation: text to trees, and trees to S-expressions |
| `fruiting/` | trees to S-expressions of ϝ, for any language given as a scope |
| `hypha/` | a language on fruiting, with its operators and examples |
| `gen/` | generated: each `.myc` source as S-expressions, which is what runs |

    node digamma/digamma.mjs                                        prompt
    node digamma/digamma.mjs digamma/demo.vau                       run S-expressions
    node digamma/digamma.mjs gen/hypha.vau hypha/ops-demo.hypha       run hypha
    node digamma/digamma.mjs gen/hypha.vau --rewrite hypha/ops.hypha  print hypha as S-expressions
    node check.mjs; node digamma/test.mjs                           tests

File names in `use`, `grammar` and `syntax` are relative to the file they are in.

## Compiling

ϝ is interpreted unless asked otherwise. `(compile x)` prepares code once, so that running it again
doesn't take it apart again:

    (define fib (compile fib))       ; a function or operative: a compiled copy
    (eval (compile '(+ x 1)) e)      ; an expression
    (load "file.vau" compile)        ; a file, form by form

Results don't change, even if an operator is redefined later. hypha and the tools compile everything.
`(macro f)` makes an operative that evaluates whatever `f` rewrites its operands to; compiled code
rewrites each use once.

## Changing a `.myc` file

    node digamma/digamma.mjs mycelium/rewrite.vau hypha/language.myc > new.vau && mv new.vau gen/language.vau
    node check.mjs

Never redirect straight into `gen/`: the shell empties the file before it is read.
`mycelium.myc` rewrites itself, so do it twice, and keep a copy of `gen/mycelium.vau` until
`check.mjs` passes.
