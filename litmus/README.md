# litmus

`litmus:`, a hypha keyword for examples that must hold.

The name is from the dye made of lichens, which are partly fungus: dip something in, and it is one of two colours.

| File | |
|---|---|
| [`litmus.hypha`](litmus.hypha) | the keyword |
| [`laws.hypha`](laws.hypha) | laws, tried on many values |
| [`litmus-laws.hypha`](litmus-laws.hypha) | examples of laws, and of what is said of wrong ones |
| `litmus.hypha`, `litmus-*.hypha` in other directories, up to two deep | their examples, which `./check` runs |
| [`run.hypha`](run.hypha) | runs commands, many at once, and compares what they print |
| [`commands.txt`](commands.txt) | commands, and what they should print |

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

[`check`](../check) counts the examples in the text of each file itself, so if mold left one out, the numbers would differ.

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

## Commands

What takes a process of its own is written as in a terminal, in `commands.txt`. This is the notation of cram (Rao 2010), without the
indentation: a command after `$`, more lines of it after `>`, then what it prints, and how it ends in brackets if that isn't 0.

    $ echo 'def x = y' > _t.hypha
    > hypha _t.hypha
    _t.hypha:1: fruit: unbound y
    [1]

`./check` writes one such file, of these commands, all files with examples, and all files in `gen/`, and gives it to `run.hypha`. It works
in a copy of mold, so commands can write what they like, but each needs file names of its own, as they run at the same time.

`digamma` and `hypha` run a file, `compile` and `ran` make a program without the interpreter. They are defined in `check`.

**How it works.** Every command has an [actor](../septa), and a `foreman` starts as many as there are cores. Mold has no way to start a
process, so an actor sends its command to `"sh"`, and that is printed. The shell that reads it runs it, writes down what it
prints, and then says whose it was, which `line` reads and an actor hears. An actor whose command prints something else dies of that. The
foreman hears of it, as a supervisor does (Armstrong 2003), and tells all of them in the order of the file.

**Whose commits.** Before that, `check` names each commit since `origin/main` whose author or committer isn't phi, and stops.

**What isn't mold.** If mold were broken, it could also say that all is well. So `check` is a shell script, which asks for three things:

| | |
|---|---|
| two wrong commands and a right one are told apart | or `run.hypha` may not see a difference |
| as many commands held as `grep` counts | or some may have been left out |
| each `litmus:` says as many as `awk` counts in its text | or examples may have been left out |

A process gets 3 minutes, or 3 minutes of computing where the system has no `timeout`.

## Laws

A law should hold for every value of some kind, so it is tried on many. `choose n` is a number below `n`, and what is made with it
is a value of that kind:

    use "../litmus/laws.hypha"
    def list_of g = if choose 4 == 0 | [] | (let x = g 0: cons x (list_of g))
    def lists _ = list_of (\_ -> choose 100)
    litmus:
      [] = law (random 100 1) lists \xs -> reverse (reverse xs []) [] == xs

`law` gives `[]` if it holds, and otherwise the smallest value that it could find for which it doesn't, with the choices that lead to it:

    ["not for", [1, 0], "which gives", false, "again [1, 1, 1, 0, 0]"]

| | |
|---|---|
| `random n seed` | n values. The same seed makes the same ones each time, so to try others, change the seed |
| `all_of n` | every value there is, if there are at most `n` |
| `again [...]` | the one that these choices lead to, made smaller if it can be. So what went wrong can be run again |

A law that never ends for some value says nothing at all, and `./check` stops its file after 3 minutes. Then try fewer values, as each is
the same as before.

`choose` is `shift`, so a value that isn't finished is a function of the next choice, and one loop does all three: it differs in who
chooses. Trying laws on random values is from QuickCheck (Claessen and Hughes 2000), and on all small ones from SmallCheck (Runciman,
Naylor and Lindblad 2008). Making choices smaller instead of values is from Hypothesis (MacIver and Donaldson 2020): then no kind of value needs
its own way to get smaller, and what comes out is always of that kind. Random numbers are Park and Miller's (1988).
