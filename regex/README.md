# regex

Regexes with groups, in time linear in the text, which [`phagy/`](../phagy) makes automata of.

| File | |
|---|---|
| [`regex.hypha`](regex.hypha) | the matcher, and ways to write regexes |
| [`bytes.hypha`](bytes.hypha) | what `automaton` and `matcher` have to know of texts, for programs for [`wasm/wasm.hypha`](../wasm/wasm.hypha) |
| [`litmus.hypha`](litmus.hypha) | examples that must hold, on lists of numbers, for the matcher and for what `phagy` makes of it |

## Regexes

`regex/regex.hypha` matches regexes with groups. It tries all ways to match at once, so there is no backtracking, and a form
of regex is a line in a table. `phagy` turns it into an automaton for one regex, made of the program's own instructions:

    use "digamma/text.hypha"
    use "regex/regex.hypha"
    use "regex/bytes.hypha"
    keywords "phagy/phagy.hypha"
    def number = some_of ["in", 48, 58]
    def range = seq [group 0 number, character 45, group 1 number]
    def range_in = phagy (\t i -> automaton bytes all_forms false (find range) (no_groups 2) i t)
    def main _ = print (show_number (at 2 (range_in "pages 12-345" 0)))

The answer is a list of where each group starts and ends, or `false`. `true` in place of the `false` above only asks if there is
a match, and leaves less code. Nothing of the regex or the forms is left, and groups that aren't there cost nothing.

Some regexes need very many states: `(a|b)*a`, and then n times `(a|b)`, needs 2^n. `automaton` counts them first, which takes
phagy about 0.2 s for an email address. Over `most_states` it leaves a table and a loop over it, which finds the same in linear
time, but only 7 MB a second where the automaton does 200. `matcher` has no limit. A loop around something that can match
nothing, like `(a?)*`, can differ from other engines in its groups.

In a program for wasm, `cons` and `==` are instructions, which phagy leaves in the program. A regex there is made with lists and
the functions below, or phagy never ends.

| | |
|---|---|
| `character c`, `["in", from, below]` | one character: `c`, or any with from ≤ c < below |
| `seq rs`, `either rs` | all of them in turn; the first of them that matches |
| `many r`, `some_of r`, `maybe r` | `r` any number of times; at least once; or not at all |
| `group n r` | `r`, with where it starts in register `2 * n`, and where it ends in the next one |
| `find r` | `r` here or further on |
| `matcher source forms yes r regs i s` | the registers, or `[]` if there are none, of the match at `i` in `s` that is preferred; false if there is none |
| `automaton source forms yes r regs i s` | the same, for use under phagy with a known regex, with a limit on the states. `source` needs a sixth entry |

## How it works

Run as it is, this is a simulation of all ways to match at once. What phagy leaves of it for a known regex is an automaton, with
positions in its variables (Laurikari's tagged automata, 2000).

A regex is `["in", from, below]` or `[name, ...]` for a name in a table of forms, `[name, notes the position?, ways]`. Ways are in
order of preference, and each lists what to match in turn: 1 and 2 are the parts of the regex, and 0 is all of it. `tag` is the
form that notes the position, in register `n` for `["tag", n]`.

What is matched in turn is a list. `flat` puts the parts of `[".", r, s]` in it, and leaves out `[""]`, so these are no forms. What
matches the same is then more often written the same, and makes one state and not two: an email address has a third less code.

**Threads** are `[what is left to match, registers]`, in order of preference. `open` opens them up to a character. One that leaves
the same as one before can't win, and none can after one that has nothing left. `after c ts seen` has the threads that `c` leaves,
without what they repeat.

**Classes.** `cuts` has the characters where the class can change: any character between two of these does what the first of them
does. `needed` keeps those after which other threads are left. `tree` has the questions that tell the classes apart, as few as
possible: `[threads left]`, or `[character, tree if it is before that, tree if not]`. Its `xs` are the characters after `low` where
another class starts. `halves` gives the first half and the rest, which has the middle one, with `far` moving twice as fast.

**Running.** `run room source how threads best i s` gives the registers of the best match that starts here, or `best`. `how` is
`[forms, only yes or no?]`. A text is what `source` says: `[has it ended at i?, the character at i, is it before another?, the next i,
more than any character]`, where the first four are functions of the program. `room` does nothing here: phagy takes arguments for
endless if they get three times as large as they were, which states may.

**Too many states.** A state is the list of what the threads have left, and there can be 2^n of those, but what a single thread can
have left is one of a few more than the regex has characters (Antimirov 1996). `few_states how blank room todo known` makes the
states in `todo` until there are none left, or more than `room`. `blank` is the registers with nothing in them.

`derivatives forms blank todo known` has all that a thread can have left, and `rows` makes a table of them: a row has a way out for
each thread that `open` makes, in order of preference, `[from, below, row after it, the registers it notes]`. The row is -1 where
nothing is left, and `[]` stands for no registers. This is Thompson's simulation (1968), with a register list per thread as in
Pike's: `simulate rows yes regs i s`, the sixth entry of `source`, has to be a function that phagy leaves alone.

In [`bytes.hypha`](bytes.hypha) that is `simulated`, which is `simulate` out of a cell, as phagy can't know what is in one.
`follow rows yes regs row others new best i t` goes through the ways in `row`, then through the threads in `others`, and collects
those after the next character in `new`, the last one first. A way that nothing is left after is the best match so far, and drops
`others`. The program's functions have the names of wasm's instructions here, so this is written out in those.
