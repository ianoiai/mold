# litmus

`litmus:`, a hypha keyword for examples that must hold.

The name is from the dye made of lichens, which are partly fungus: dip something in, and it is one of two colours.

| File | |
|---|---|
| [`litmus.hypha`](litmus.hypha) | the keyword |
| `litmus.hypha`, `litmus-*.hypha` in other directories | their examples, which `check.mjs` runs |

## Examples

`litmus:` takes one a line: what it gives, and the code, after `=` or as a block. With `fails`, it is what is said of code that is
wrong, whether it can't be read or goes wrong when it runs. File and line can be left out.

    keywords "../litmus/litmus.hypha"
    litmus:
      5 = 1 * 2 + 3
      fails "no precedence between + and ++" = 1 + 2 ++ 3
      12:
        def f x = x + 2
        f 10

This is `"3 ok"`, or a list of what was wrong: `[line, "want", ..., "got", ...]`. The code is the program's own, so it can use what is
defined above it, and what it defines in a block stays there. Text that can't be parsed stops the whole file, and
something that never ends does too, so each file of these should have its own process.

`check.mjs` counts the examples in the text of each file itself, so if mold left one out, the numbers would differ.

In a type theory, a text is compared with what a line prints, so both the value and its type:

    litmus:
      "3 : ℕ" = plus 1 2
      fails "expected ℕ, got U 0" = suc ℕ

A proof holds if it is accepted, so where its type is long, `"0 : ℕ"` with a `0` as the last line of the block will do. `data` in
a block is only good for being refused: what is computed later looks for it in the file, so it has to be defined there.

`rewritten e` is the code that `e` is rewritten to, as `--rewrite` prints it, but as a list, so an example can be about code too:

    litmus:
      "(%λ (x) ((+ 1) x))" = show $ rewritten \x -> 1 + x

With `phagy`, that is what is left of a program.
