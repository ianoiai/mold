# serpula

Automata, which [`phagy/`](../phagy) compiles. Regexes are the notation for them: of texts, with groups, in time linear in the text,
and of protocols.

The name is of a worm that builds a hard tube of lime and lives in it, and of dry rot, a fungus that carries water through thick
strands from one piece of wood to the next.

| File | |
|---|---|
| [`forms.hypha`](forms.hypha) | what regexes are made of, and ways to write them |
| [`states.hypha`](states.hypha) | the matcher, as a relation of [菌連](../菌連), and the table of its states |
| [`regex.hypha`](regex.hypha) | runs that table, and what `phagy` makes an automaton of |
| [`looks.hypha`](looks.hypha) | what a regex can ask of the characters around a place: ends of the text, of lines and of words |
| [`notation.hypha`](notation.hypha) | regexes from the usual notation, as in `[a-z]+@` |
| [`unicode`](unicode) | makes `gen/serpula/unicode.txt` from Unicode's own tables, which it downloads |
| [`unicode.hypha`](unicode.hypha) | sets of characters by name, from that file |
| [`classes.hypha`](classes.hypha) | sorts characters into the few classes that a regex tells apart |
| [`bytes.hypha`](bytes.hypha) | what `automaton` and `matcher` have to know of texts, for programs for [`wasm/wasm.hypha`](../wasm/wasm.hypha) |
| [`characters.hypha`](characters.hypha) | the same for regexes over classes of characters |
| [`utf8.hypha`](utf8.hypha) | reads characters and their classes from the bytes of a text |
| [`lazy.hypha`](lazy.hypha) | automata with too many states, made while they match |
| [`skip.hypha`](skip.hypha) | which characters a search for a regex can pass over |
| [`leap.hypha`](leap.hypha) | passes over them, in programs for wasm |
| [`protocols.hypha`](protocols.hypha) | two more forms: things that happen side by side, and what cuts others short |
| [`protocol.hypha`](protocol.hypha) | the keyword `protocol`, for what may happen when |
| [`steps.hypha`](steps.hypha) | its operators, and what a protocol says of itself |
| [`graph.hypha`](graph.hypha) | the states and steps of an automaton, which [`agar/`](../agar) draws |
| [`chart.hypha`](chart.hypha) | the same for a `protocol`, with its own names for the states |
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

    use "spore/text.hypha"
    use "serpula/regex.hypha"
    use "serpula/bytes.hypha"
    keywords "phagy/phagy.hypha"
    def number = some_of ["in", 48, 58]
    def range = seq [group 0 number, character 45, group 1 number]
    def range_in = phagy (λ t i → automaton bytes all_forms ⊥ (find range) (no_groups 2) i t)
    def main _ = print (show_number (2⌷range_in "pages 12-345" 0))

The answer is a list of where each group starts and ends, or `⊥`. `⊤` in place of the `⊥` above only asks if there is
a match, and leaves less code. Nothing of the regex or the forms is left, and groups that aren't there cost nothing.

Some regexes need very many states: `(a|b)*a`, and then n times `(a|b)`, needs 2^n. `automaton` counts them first, which takes
phagy about 0.2 s for an email address. Over `most_states` it leaves a table, and the program makes the states it
meets while it matches. That finds the same in linear time, at 55 to 180 MB a second
in nine benchmarks of rebar, where the automaton does up to 200. In three where nearly every letter leads to a new state it is 4. `matcher` has no limit. A loop around something that can match
nothing, like `(a?)*`, can differ from other engines in its groups.

`yes` says what to give, and `forms` what counts as a match:

| | |
|---|---|
| `⊥` | the match that is preferred |
| `⊤` | is there one? |
| `"first"` | the registers as soon as anything matches: `a+` only takes one |
| `"every"` | a list of the registers at each place where a match ends, the first one first; `[]` if there is none |
| `all_ways` in place of `all_forms` | a match doesn't stop what is less preferred: with `⊥`, the longest wins, and with `"every"`, all ends are there |

With `find`, each end has the match that starts first. `"every"` with `all_ways` and many regexes is what Hyperscan does (Wang et al. 2019): a
`group` around each tells which it was.

In a program for wasm, `cons` and `==` are instructions, which phagy leaves in the program. A regex there is made with lists and
the functions below, or phagy never ends.

| | |
|---|---|
| `character c`, `["in", from, below]` | one character: `c`, or any with from ≤ c < below |
| `seq rs`, `either rs` | all of them in turn; the first of them that matches |
| `many r`, `some_of r`, `maybe r` | `r` any number of times; at least once; or not at all |
| `group n r` | `r`, with where it starts in register `2 * n`, and where it ends in the next one |
| `find r` | `r` here or further on |
| `matcher source forms yes r regs i s` | the registers, or `[]` if there are none, of the match at `i` in `s` that is preferred; ⊥ if there is none |
| `automaton source forms yes r regs i s` | the same, for use under phagy with a known regex, with a limit on the states. `source` needs a sixth entry |

**Graphs.** `graph forms letters names r` is what the automaton of `r` can do: `[names, steps]`, where a step is `[state, letter, state after it, deeds]`,
and states are numbers. `letters` has a name for each letter, from 0 on. `names` are for the states, in the order in which they are found, breadth first. If there are more or
fewer of them than states, those are called by their numbers. `graph` stops at `most_states`.

**Looks.** `["look", before, after]` matches nothing, but only between two characters that are in these ranges. Each is a list of
`[from, below]`, where `[]` is for any character, and -1 is what is outside the text. `looks.hypha` has names for the usual ones.
A regex without a look leaves the same code as if there were none.

| | |
|---|---|
| `text_start`, `text_end` | `\A` and `\z` |
| `line_start`, `line_end` | `^` and `$` where lines end with a newline |
| `edge word`, `no_edge word` | `\b` and `\B`, for the ranges of characters that words are made of, like `[[48, 58], [97, 123]]` |
| `look before after` | any other |

- `source` needs a seventh entry if a regex looks back: `before s i` gives the character before `i`, or -1.
- They look at one character on each side, so in bytes, a letter that isn't ASCII is a few characters that are in no word.
- The ranges given to `edge`, `no_edge` and `all_but` are in order.
- -1 is `nowhere`. A program for wasm needs that name, as `0 - 1` is an instruction there.
- phagy can take over a minute for a regex that ends with `edge` and has a few dozen states, such as `a[ab]{4}\b`.
- Inside `both_of` and `unless`, what a look asks of the character after it is not kept, so they don't belong there.

## The usual notation

`parsed text flags n` reads a regex as Rust's regex crate writes them (Gallant 2014), and gives `[regex, groups]`. All of it is group
`n`, and `groups` counts those with the ones before, for `no_groups`. Flags are the letters that are on at the start, `i`, `s`, `x`, `U`
and `R` as in `(?i)`, and four more:

| | |
|---|---|
| a number | the character that ends lines, for `.`, and `^` and `$` with `m`; without it, a newline |
| `"u"` | a character is what UTF-8 says; without it, a byte |
| `"8"` | a regex that could match a part of a character is wrong |
| `"c"` | the regex is over whole characters: a set of them is `["set", ranges]`, for `in_kinds` below |

    use "serpula/notation.hypha"
    let [r, n] = parsed "([a-z]+)@" ["u", "8"] 0: matcher source all_forms ⊥ (find r) (no_groups n) i s

If it can't, it stops with `["wrong", why]`, or with `["missing", what]`: Unicode's `\b` needs `"c"`, and with `"c"` a byte that isn't
ASCII can't be asked for. Names of groups are read, but not kept.

Without `"c"` the matcher sees bytes. `utf8` writes a set of characters as ranges of bytes in turn, as RE2 does (Cox 2010), and what
starts alike is written once.

**Unicode.** With `"u"`, `\w`, `\d`, `\s`, `\p{...}` and `(?i)` are Unicode's. `serpula/unicode` makes the sets from `ppucd.txt`, all of Unicode's
properties in one file, of ICU 79, for Unicode 18. It is 150 KB, and only made again
for a new version of Unicode, as that needs the network. All but the age of characters, script extensions and `InCB` are there. Names are matched as Unicode says, without regard to case, `_`, `-`
and spaces, also with `gc=`, `sc:` or `is`. Each line has its length in front, so that finding one doesn't mean reading all.

**Whole characters.** `\w` is about 800 ranges, and in bytes each has a few states of its own. But a regex tells only a few kinds of characters apart: `\b\w+\b`
only two. `in_kinds r 1114113` sorts all characters into such classes, as flex does (Paxson 1987), and gives

    let [by_class, tree, n, table] = in_kinds (parsed "\\w+@" ["u", "8", "c"] 0).head 1114113

- `by_class`, the regex over the numbers of `n` classes, which leaves as small an automaton as one for ASCII,
- `tree`, for `class_in tree c`,
- `table`, the same as a text, for `characters table n` in place of `bytes` in a program for wasm: a byte for each character of ASCII and four for each
  place where the class changes further on. For `\w` that is 6 KB. It is `⊥` with more than 104 classes.

An ASCII character is looked up, and any other is decoded and searched for, in about 11 steps. What isn't UTF-8 is the character 1114112, one for each
byte, which only `\b` counts as something: no word. Places are still counted in bytes, and a search
has to start at a character. `source` needs an eighth entry, `next s i`, if letters aren't all of one size.

**Tests.** `serpula/rust` runs those of Rust's crate, 345 of which go back to Fowler's for POSIX. It takes half a minute and says how many
held, how many need what is missing, and each that is wrong. Two are missing: they ask for single bytes and Unicode's `\b` at once. It isn't in `./check`, as it needs the network. The tests are for the
matcher as it is, not for what phagy leaves of it. `regex-lite.toml` is left out: it is for another engine, and contradicts the others.

`said` in `rust.hypha` is a line for a test. `matches` finds one match after another: an empty one right after the last doesn't count, and
one inside a character only does if the test says `utf8 = ⊥`. A test is matched by characters, or by bytes if it says so, and the other
way if the first can't. Its place is how far it is, the letters after it, each `[where, class, bytes]`, and the one before. A search that ends before the
text does still sees the letter after it, so there the end counts as that letter (`ending_before`).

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

The regex is over characters if it has a set of more than 16 ranges, or Unicode's `\b`, and over bytes otherwise.
Unicode has grown since rebar counted: three benchmarks that count kinds of characters find other numbers here.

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

These need more than a list of ways. In place of that, a form can have a function: `f inside is_over r` gives the ways to go on
in `r`, and if `r` can also match nothing. A way is `inside left wrap`: it goes on in `left`, and `wrap` says what is left of `r` when `left` is what is left of that.
`is_over left` asks if `left` can match nothing.

`protocol`, from `protocol.hypha` as a keyword and `steps.hypha`, gives the letters names, and writes the forms as operators:

    protocol door knock open close:
      many (knock / "wait" → open → close)

| | |
|---|---|
| `a / "b"` | hears `a`, and does `"b"` |
| `r ∥ s` | `both_of r s` |
| `r → s` | `r`, and then `s` |
| `r ∪ s` | one of the two |
| `r until s` | `unless s r` |

The first binds the tightest, and the last the least. `def` lines can go before the last one, which is the protocol. In place of them, lines
`A = ...` are states: each can go on as any other, `open → A`, and the first is where it begins. That is always the end of what a state does,
as in a right-linear grammar (Chomsky 1956).

With `protocol p a b ⇄ c:`, each of `a` and `b` is said as well as heard, and `dual r` is `r` from the other side: what one hears, the other
says. `c` is the same for both.

`p.life` is the regex, `p.forms_in` its forms, `p.alphabet` the names of its letters, and `number_of p "a"` the number of one.

`∥` and `→` are from process calculi, CSP (Hoare 1978) and CCS (Milner 1980), and `dual` is from session types (Honda 1993). There is no
restriction and no sending of names, as in the π-calculus (Milner, Parrow and Walker 1992): the number of letters is fixed.

[`hartig/`](../hartig) has the protocols that are made of these: TCP, and the streams of HTTP/2.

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

**What can match.** `taking how last left next notes seen onto over xs` is a relation of [菌連](../菌連): the text `xs` starts with what is `left` to match, after the letter
`last`. It goes through the forms in order of preference, and as soon as it has read a letter, it waits for the rest. `how` is `[forms, only yes or no?, does it go on
for ever?, registers with nothing in them, reps]`. `seen` is what was left on the way here, so a loop that has gone around on nothing ends. `onto`
puts what comes after a form's function back, and `over` says what to do when nothing is left.

**The table.** Such a goal waits with a key, `[the letter before | what is left]`, and goals with the same key are one row of a table: `tabled` runs each once, on a text nobody
knows. So the rows are what a single thread can have left (Antimirov 1996), and tabling (Tamaki and Sato 1986) finds them. A row has a way out for each answer, in order of preference,
`[from, below, row after it, the registers it notes]`, with what to do after that for a protocol. The row is -1 where nothing is left, and `[]` stands for no
registers. If such a way has a range, that is what a look asks of what comes next. `that_count` leaves out what can't win: a way to the same as one before, and all
after one that needs nothing more. `compiled how start` is `[table, where to start]`, with a row to start in for each kind of character before.

`regex.hypha` gets this by the keyword `states_of`, and not with `use`. So a program that has only the automaton has nothing of 菌連 in it.

Everything after this only sees rows, and not regexes, forms or looks.

**Running.** `run source table how rows regs best i s` gives the registers of the best match that starts here, or `best`. A state is `rows`, a list of numbers, and
`regs` has the registers of the thread in each. `went how k ways` says what the character `k` does: `[the threads after it, what has matched]`, where a thread is
`[which one it comes from, its row, what it notes]`. `moved` does what these say to the registers. `how` has the leap as well now. A text is what
`source` says: `[has it ended at i?, the character at i, is it before another?, the next i, more than any character]`, where the first four are functions of the program.
The records at the top of `forms.hypha` and `regex.hypha` name the places in `how`, in a source and in the ways that `ways_from` gives.

**Classes.** The character isn't known to phagy, but `class_of less c tree go` asks which class it is in, and what comes after is a function, `go k`, that gets a
character of that class. So all of that is known, and is written once for each class: partial evaluation calls this The Trick (Jones, Gomard and Sestoft 1993). As
it comes to nothing but calls of `run`, phagy leaves one function for each state, with registers for parameters, and no trace of threads, lists or `go`.
`cuts_of` has the characters where another class starts: those after which `went` says something else than before.

A state is made of known things only, so what finds the next one is marked `ahead`: ϝ runs `went`, as `reached`, and the like as they are. `run` is `stay`, so phagy doesn't look for loops: a state it has met is a function.

**Leaps.** While a search is where it started, most characters can't begin a match, and those needn't be read. `beginnings` has the characters that can be first in a
match, second, and so on up to 16, or to where a match can end. `skip_for` makes a table of these: how far a search can go on if a character, or two in turn,
stand where the match would have its last one of those. That is Boyer and Moore's idea (1977) in Horspool's form (1980), with sets in place of the letters of one word,
and pairs as Wu and Manber have them for many words (1994). V8's regexes look ahead by sets too. `quicker` picks the number of characters and the table
that should be fastest in English text, and `[]` says that reading every character is. So literals aren't looked for: `(?i)holmes|watson` or a date gain as well.

A plan is `[characters looked at, how far at most, table, table of what fits at the first places, how many of those]`, with numbers as letters from `#` on. `leap`
goes to the next place that fits, and the automaton starts there; when it is back at the start, that is one more leap. So the time stays linear.
It needs a `source` with a seventh entry that does it, which `bytes` has and `characters` doesn't.

**Many matches.** `every` puts the registers of a match before what the rest of the search gives: `and_then how won rest`. A list
of them in the arguments would grow, and phagy would write a state again for each length. `all_ways` has a form named `""`, for
when nothing is left: a row then keeps the ways after a thread like that, if the table `goes_on`.

**Looks.** What comes before is known when a goal gets to a look, as it is in the key, and a goal whose look doesn't want it fails.
What comes after isn't known yet: `next` is what looks ask of it, `[]` or `[ranges]`. The next letter is taken from `common_ranges` of its own and
these, and if nothing is left to match, they are the range of the end, with -1 for no letter.

Owens, Reppy and Turon (2009) make derivatives by classes of characters, and this does so for the character before, too: `reps` has
the first of each class that the looks tell apart, `cut_up` parts a range between them, and the key has that one in place of the letter. Keys after which the ways are all the same share a
row, so a look that can't be met any more makes no more states. `starting` asks `source` for the first one, and leaves one automaton for each.

**Too many states.** A state is a list of rows, so there can be 2^n. `few_states table how room todo known`, with `most_states` for `room` in `few_enough`, makes the states in `todo` until there are none left, or more than `room`.
If there are too many, the table is left as it is. This is Thompson's simulation (1968), with a register list per thread as in
Pike's: `rows wanted plan k regs i s`, the sixth entry of `source`, has to be a function that phagy leaves alone. It starts in row `k`, and leaps by `plan` if that isn't `[]`. `wanted` is 1 to stop
at the first match, 2 for every one, and 0 for the one that is preferred. With `all_ways` the row is -2 in place of -1, so what is less
preferred goes on. Such a way also has the last thing that was left before nothing was: of two that end from there at one place, only the first one counts.

In [`bytes.hypha`](bytes.hypha) that is `simulated`, which is `simulate` out of a cell, as phagy can't know what is in one. It asks
`match_lazily`, below. For every match it is a plain loop over the table, about 7 MB a second: `follow read on rows regs row others new won c i t`
goes through the ways in `row`, then through the threads in `others`, and collects those after the next character in `new`, the last one first.
The program's functions have the names of wasm's instructions here, so this is written out in those.

**States made while matching.** What `simulate` knows after a character depends only on the threads it had, in their order, and on the
character. So [`lazy.hypha`](lazy.hypha) keeps each list of threads it meets as a state, and writes down where each class of characters leads
the first time it is asked. Thompson's matcher (1968) made its lists while reading, and Aho's `egrep` kept them as the states of an automaton; RE2 (Cox
2010) bounds how many are kept, and starts over when that is full.

All of it is numbers in the program's linear memory, in `room`s of 256 KB, at most 32 of them for a regex. When they are full, only the state it is in is
kept. So a regex can need any number of states, and a text that keeps leading to new ones takes about 250 ns a character.

| | |
|---|---|
| a state | its threads, the next state with the same hash, then for each class of characters where it leads, then for each how it got there |
| where it leads | a state, plus 1 if something has matched here; 0 if nobody asked yet; or less than 0 if it ends here |
| how it got there | the next state, which thread matched and what it notes, then for each thread after it, which one it came from and what that notes |
| `log` | for each of the last 256 K characters, where the way that was taken is written |

`run_on` does nothing but follow and log. Registers are found afterwards, by walking the log back from the end of the match: each thread has only one it came from, so no
search is needed, and the last note of a register is the first one met. Kearns (1990) and Dubé and Feeley (2000) find what a regex matched this way.
A register costs nothing while matching, but the way back is as long as the match, except where `dirty` says that no thread
like this can have noted anything before. `from_here` finds the registers of every thread and goes on from those,
when the log is full or the states are.

There is one automaton for each table, whichever text it is asked about, so one search leaves the next what it has learned.
