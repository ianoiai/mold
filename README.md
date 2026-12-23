# mold

Mycelium, a small notation after Rhombus's shrubbery, and atto, a language in it,
hosted on ϝ: operatives, first-class environments and shift/reset.

Only `digamma.mjs` is JavaScript. It reads S-expressions; everything else is ϝ.

    node digamma.mjs                                  prompt
    node digamma.mjs demo.vau                         run S-expressions
    node digamma.mjs gen/atto.vau ops-demo.atto       run atto
    node digamma.mjs gen/atto.vau --rewrite ops.atto  print atto as S-expressions
    node digamma.mjs rewrite.vau x.myc > gen/x.vau    Mycelium to S-expressions
    node check.mjs; node test.mjs                     tests

`.myc` files are sources in Mycelium notation; the `.vau` file of the same name
in `gen/` is generated from it.
`demo.vau` and `rewrite.vau` are written by hand.

| Source | Contents |
|---|---|
| `mycelium.myc` | the parser, and trees to S-expressions |
| `fruiting.myc` | atto: rewriting its trees to S-expressions |
| `atto.myc` | the command above |
| `ops.atto`, `prelude.atto` | what `infixl` means, and the usual operators |
| `operator-lines.myc` | an example of `syntax "file"` |

## Changing the parser

It rewrites itself, so keep a working copy until the new one reproduces itself:

    cp gen/mycelium.vau old.vau
    node digamma.mjs rewrite.vau mycelium.myc > new.vau && mv new.vau gen/mycelium.vau
    node check.mjs

Never redirect straight onto `gen/mycelium.vau`: the shell empties it before it is read.
