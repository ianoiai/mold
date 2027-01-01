# spore

ϝ: a minimal evaluator of operatives, in the line of Shutt's `$vau` (Kernel, 2010), with first-class environments and
`shift`/`reset` (Danvy and Filinski 1990). It is written in hypha, which compiles it.

| File | |
|---|---|
| [`spore.hypha`](spore.hypha) | the interpreter, as a program for [`wasm/wasm.hypha`](../wasm/wasm.hypha) |
| [`text.hypha`](text.hypha) | strings, numbers and the system, for any such program |
| [`digest.hypha`](digest.hypha) | `digest t`: SHA-256 of a text |
| [`host.hypha`](host.hypha) | `host char part`: a keyword that makes these names mean what `runtime` has by them |
| [`spore.mjs`](spore.mjs) | runs `gen/spore.wasm` in node |
| [`demo.vau`](demo.vau) | examples |

    node spore/spore.mjs [file argument ...]

What it says at its prompt is tested in [`litmus/commands.txt`](../litmus/commands.txt).

This runs `gen/spore.wasm`, which hypha made of `spore.hypha`, or another program it made, in WebAssembly or JavaScript:
`SPORE=/path/to/program`. Programs only need WASI, so other hosts can do without `spore.mjs`.

## Examples

These are from [`demo.vau`](demo.vau).

An operative can bind names it is given, and stays hygienic:

    (define or2 (ϝ (a b) e (let ((t (eval a e))) (if t t (eval b e)))))
    (define t 5)
    (or2 ⊥ t)                                    ; 5

Delimited control, resumed twice:

    (+ 1 (reset (* 2 (shift k (+ (k 3) (k 4)))))) ; 15

A paused computation is just a value:

    (define paused (reset (let ((a (shift k k)) (b (shift k k))) (list a b))))
    (define half (paused "a"))
    (list (half "b") (half "c"))                  ; (("a" "b") ("a" "c"))

Environments are values:

    (define box (extend (here)))
    (eval '(define secret 42) box)
    (eval 'secret box)                            ; 42

They are also tables, where any value is a key. `(at k e)` is what `k` is there, or `⊥`, and `(rows e)` lists keys and values, in
an order that depends on the keys but hardly on how they came in; not those of the environment it extends.

    (define ages (extend ⊥))
    (put ages '(ada 1815) 36)
    (at '(ada 1815) ages)                         ; 36

## Faults

`(attempt f bad)` calls `f` without operands, and `(bad why)` if something in it goes wrong. `(error why)` does, with any
value as the reason; so do a value that a primitive isn't for, a missing name or file, and text that can't be read. Hypha has
both too: `attempt (λ _ → e) (λ why → ...)`, compiled or not. An `attempt` is also a `reset`, so a fault goes to
the innermost one that is running, and a continuation taken out of one no longer has it. Without one, a fault ends
the program, or only the line at the prompt. Running out of memory, or never ending, can't be caught.

## Input

`(line)` is the next line of what this is given to read, with its end, or `""` when there is no more. It waits until there is one, so
whatever runs next to this can say when something has happened. [`litmus/run.hypha`](../litmus/run.hypha) learns that way that a
process has ended.

## Preparing code

ϝ prepares every expression once, the first time it runs, and keeps the result with it: pairs never
change. A call also keeps the code of the operative it last saw, and prepares it again if that changes,
so redefining an operator is always safe.

`(macro f)` makes an operative that evaluates whatever `f` rewrites its operands to. Each use is
rewritten once; `λ`, `let`, `cond` and `and` are made this way.

`(noted f x)` is the function `f` with `x` said about it, and `(note f)` is that `x`, or `⊥`. `(closure f)` is what
`ϝ` made `f` from, its parameters and body, with the environment it was made in, or `⊥` for a primitive. For what
`macro` made, it is the operative that rewrites.

## How it works: spore.hypha

Pairs, strings and continuations are hypha's, so `shift` here is `shift` there (Reynolds 1972). Everything that isn't in the tables
`specials` and `primitives` is defined in ϝ itself, in `prelude`.

**Environments** are the only tables: trees of bindings in the order of a hash of their keys, `code_for`, each `extend`ed from another
or from nothing. A hash only says where to look, and `equal` decides, so functions and environments, which are equal to
themselves alone, all have the same one, and a table with many of them as keys is slow. Nothing balances a tree, as
hashes come in no order (random search trees: Hibbard 1962). Names are what is looked up most, so a key is a symbol, compared by identity
in `look_symbol`; any other value gets one that nobody else has, with the value in a list as its label, for `look_label`. `symbols` is a
table too, where each is found by its label. `bind p v e` matches a tree of names
against a value.

**The evaluator.** An expression is prepared once, as a function of an environment, kept in its pair. `macro f` asks `f` once for
each place. `by_list f` is `f`, for all operands in a list, and not one at a time.

**Text.** `read` reads everything up to a `)` or the end, and gives where that is. `datum` gives what starts at a place, and where it
ends, and `skipped` where the next one starts. In `read_string`, `parts` is what is before `from`, the last one first.

**Functions that were compiled with this, from files.** They take the place of definitions in the same text. What those files define
is looked up the first time it is needed: `held` finds it. `files` has, for each, what says that it is this one, a cell
for its environment, and pairs of names and functions.

**Running.** `program` is the file this runs, and in ϝ, `(program)` gives its name. Others are found from there: `gen/a/b.vau` for `a/b.hypha`.

## How it works: text.hypha

Strings are UTF-8. Numbers are ints, or floats if they are large, and `number_in t` is one or ⊥.

**The system** is as WASI has it (preview 1, 2019). It only sees memory: 0 for what is asked for, 64 for what comes back, and 1024
on for bytes.

| | |
|---|---|
| `read_part from n` | at most `n` bytes from there: `""` at the end, ⊥ if there is nothing to read, as in a directory |
| `line_from from parts` | the next line from there with its end, or what is left, `""` at the end |
| `file_text path` | the text of a file, or ⊥. The first directory that is open is the one this runs in, and the second is `/` |

## How it works: digest.hypha

SHA-256 (NIST, FIPS 180-2, 2002), for keys that are made of what they name. Ints have 31 bits here, so a word is two halves of 16, each in
four bytes of memory: 40000 on for the constants, then what is known so far (40576), the 64 words of a block (41024), and
the letters `a` to `d` and `e` to `h` of the standard (42048 and 43072). As `b` is what `a` was a turn before, and so on, each `turn`
only adds one `a` and one `e`, 8 bytes further. `turned h l p` is the lower half of a word turned right, where p is two to
the number of bits; with the halves swapped it is the upper one. The constants are parts of roots of primes, and worked out.
