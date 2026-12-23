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

## Preparing code

ϝ prepares every expression once, the first time it runs, and keeps the result with it: pairs never
change. A call also keeps the code of the operative it last saw, and prepares it again if that changes,
so redefining an operator is always safe.

`(macro f)` makes an operative that evaluates whatever `f` rewrites its operands to. Each use is
rewritten once; `λ`, `let`, `cond`, `and` and `or` are made this way.

## Changing a `.myc` file

    node digamma/digamma.mjs mycelium/rewrite.vau hypha/language.myc > new.vau && mv new.vau gen/language.vau
    node check.mjs

Never redirect straight into `gen/`: the shell empties the file before it is read.
`mycelium.myc` rewrites itself, so do it twice, and keep a copy of `gen/mycelium.vau` until
`check.mjs` passes.
