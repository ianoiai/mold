# serpula

Automata, which [`phagy/`](../phagy) compiles. Regexes are the notation for them: of texts, with groups, in time linear in the text,
and of protocols.

The name is of a worm that builds a hard tube of lime and lives in it, and of dry rot, a fungus that carries water through thick
strands from one piece of wood to the next.

| File | |
|---|---|
| [`regex.hypha`](regex.hypha) | the matcher, and ways to write regexes |
| [`notation.hypha`](notation.hypha) | regexes from the usual notation, as in `[a-z]+@` |
| [`bytes.hypha`](bytes.hypha) | what `automaton` and `matcher` have to know of texts, for programs for [`wasm/wasm.hypha`](../wasm/wasm.hypha) |
| [`protocols.hypha`](protocols.hypha) | two more forms: things that happen side by side, and what cuts others short |
| [`tcp.hypha`](tcp.hypha) | TCP's connections, as a regex over events |
| [`litmus-tcp.hypha`](litmus-tcp.hypha) | examples of those, and RFC 9293's diagram |
| [`litmus.hypha`](litmus.hypha) | examples that must hold, on lists of numbers, for the matcher and for what `phagy` makes of it |
| [`litmus-notation.hypha`](litmus-notation.hypha) | examples of the notation |
| [`rust`](rust) | runs the tests of Rust's regex crate, which it downloads |
| [`rust.hypha`](rust.hypha) | what a test in a file of theirs comes to |
| [`toml.hypha`](toml.hypha) | as much of TOML as those files use |
| [`rebar`](rebar) | runs a benchmark of rebar |
| [`rebar.hypha`](rebar.hypha) | writes the program for one |
| [`bench.hypha`](bench.hypha) | what such a program does: counts matches, and says how long it took |

## Regexes

`serpula/regex.hypha` matches regexes with groups. It tries all ways to match at once, so there is no backtracking, and a form
of regex is a line in a table. `phagy` turns it into an automaton for one regex, made of the program's own instructions:

    use "digamma/text.hypha"
    use "serpula/regex.hypha"
    use "serpula/bytes.hypha"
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

## The usual notation

`parsed text flags n` reads a regex as Rust's regex crate writes them (Gallant 2014), and gives `[regex, groups]`. All of it is group
`n`, and `groups` counts those with the ones before, for `no_groups`. Flags are the letters that are on at the start, `i`, `s`, `x`, `U`
and `R` as in `(?i)`, and two more:

| | |
|---|---|
| `"u"` | a character is what UTF-8 says; without it, a byte |
| `"8"` | a regex that could match a part of a character is wrong |

    use "serpula/notation.hypha"
    let [r, n] = parsed "([a-z]+)@" ["u", "8"] 0: matcher source all_forms false (find r) (no_groups n) i s

If it can't, it stops with `["wrong", why]`, or with `["missing", what]` for what the matcher has no form for: `^`, `$`, `\b` and the like,
and for what needs Unicode's tables: `\w`, `\d`, `\s` and `\p{...}` with `"u"`, and letters beyond ASCII without regard to case.
Names of groups are read, but not kept.

The matcher only sees bytes. `utf8` writes a range of characters as ranges of bytes in turn, as RE2 does
(Cox 2010). `[^a]` is ten of them, so its automaton has many states.

A loop around something that can match nothing, `r*`, is read as `(r r*)?`, as in Rust. So its groups are those of the first time around.

**Tests.** `serpula/rust` runs those of Rust's crate, 345 of which go back to Fowler's for POSIX. It takes half a minute and says how many
held, how many need what is missing, and each that is wrong. It isn't in `./check`, as it needs the network. The tests are for the
matcher as it is, not for what phagy leaves of it. `regex-lite.toml` is left out: it is for another engine, and contradicts the others.

`said` in `rust.hypha` is a line for a test. `matches` finds one match after another: an empty one right after the last doesn't count, and
one inside a character only does if the test says `utf8 = false`.

## Speed

[rebar](https://github.com/BurntSushi/rebar) (Gallant 2023) compares regex engines, and checks that they find as many matches as they should.
`serpula/rebar` is what it runs for mold. It gets a benchmark, writes a program with the regex in it, compiles that, and runs it. This goes
into rebar's `benchmarks/engines.toml`, and `'mold'` into the list `engines` of each benchmark it should run:

    [[engine]]
      name = "mold"
      cwd = "/path/to/mold"
      [engine.version]
        bin = "git"
        args = ["rev-parse", "--short", "HEAD"]
      [engine.run]
        bin = "serpula/rebar"

Only matching is timed, not compiling, as for other engines, but here that takes a second at best, so each step is stopped after 20 s, or
as many as the variable `patience` says. rebar's `--timeout` has to be longer. There is no `compile` model, and no benchmark with more than one regex.

A regex keeps its groups only if a benchmark counts them, and `grep` only asks if there is a match.

## Machines

A regex is a notation for an automaton, and the letters don't have to be a text's. For a protocol they are events, and

- a letter can say what to do: `["in", from, below, "ack"]` does `"ack"`, as in Mealy's machines (1955). The sixth entry of `source`,
  `act does i`, does the list of these and gives the next place. If a letter could mean two different things to do, `phagy`
  leaves an error there,
- what no thread wants is passed over, and nothing is ever matched: `machine source forms r i s` gives the place it has come to,
- numbers aren't in the states. They are in the place, which only `source` looks into, so the letter it reads can depend on them:
  the automaton knows *that* a segment has the right number, and `source` knows the number.

| | |
|---|---|
| `both_of r s` | `r` and `s`, each in its own order, mixed in any way: the shuffle |
| `unless s r` | `r`, but `s` at any time ends it |

These need more than a list of ways. In place of that, a form can have a function: `f open r` gives what `r` opens to, and if `r` can
also match nothing. `open` does that for a list of things in turn.

**TCP.** `connection` is 10 lines, and has the 11 states of RFC 9293 (2022), figure 5, and its steps. Only one is missing: after a RST,
SYN-RCVD should be listening again. The two sides close side by side, so FIN-WAIT-1, FIN-WAIT-2, CLOSING and TIME-WAIT aren't written
down, but follow from `both_of`. A segment can be more than one letter: an ACK of our FIN, and then a FIN.

`tcp run hear say` has the numbers. `hear` waits for an event and `say` sends a segment, so with `receive` and `send` it is an actor. It
is no more than a sketch: there are no windows, no sending again, and no checksums, and timers are events from elsewhere.

`phagy` of `machine` with an unknown `source` leaves the states alone, and calls of its functions. With `source` known, the numbers are
in each state too, for nine times the code.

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
does. `needed` keeps those after which other threads are left, or the same ones from others, whose registers may differ: in
`ab|c`, both `b` and `c` leave nothing. `from_where` puts what a thread has left where its registers were, to tell. `tree` has
the questions that tell the classes apart, as few as possible: `[threads left]`, or `[character, tree if it is before that, tree if not]`. Its `xs` are the characters after `low` where
another class starts. `halves` gives the first half and the rest, which has the middle one, with `far` moving twice as fast.

**Running.** `run room source how threads best i s` gives the registers of the best match that starts here, or `best`. `how` is
`[forms, only yes or no?, does it go on for ever?]`. A text is what `source` says: `[has it ended at i?, the character at i, is it before another?, the next i,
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
