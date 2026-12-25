# litmus

`litmus:`, a hypha keyword for examples that must hold.

The name is from the dye made of lichens, which are partly fungus: dip something in, and it is one of two colours.

| File | |
|---|---|
| [`litmus.hypha`](litmus.hypha) | the keyword |
| `litmus.hypha` in other directories | their examples |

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

This is `"ok"`, or a list of what was wrong: `[line, "want", ..., "got", ...]`. The code is the program's own, so it can use what is
defined above it, and what it defines in a block stays there. Text that can't be parsed stops the whole file, and
something that never ends does too, so each file of these should have its own process.
