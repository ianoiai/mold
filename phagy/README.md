# phagy

Partial evaluation: `phagy e` is `e`, run as far as it can be before the program is.

| File | |
|---|---|
| [`phagy.hypha`](phagy.hypha) | the keyword `phagy`, for hypha |
| [`phageskein.hypha`](phageskein.hypha) | the same for functions of ϝ, as values |
| [`demo.hypha`](demo.hypha) | an interpreter, compiled |

    node digamma/digamma.mjs gen/hypha.vau phagy/demo.hypha

## Partial evaluation

`phagy e` is replaced, while rewriting, by what is left of `e` when all that is known already has been done:

    keywords "phagy/phagy.hypha"
    def power x n = if n == 0 | 1 | x * power x (n - 1)
    def cube = phagy (\x -> power x 3)             // \x -> x * (x * (x * 1))
    def compiled = phagy (interpret factorial)     // no interpreter left: see phagy/demo.hypha

It is named after autophagy: a cell digests what it can spare of itself, and lives on what is left.

`compiled` is Futamura's first projection (1971): an interpreter and a program make a compiled program. `gen/`
keeps the result, like any translation, and its stamp covers everything it was made from. `--rewrite` shows it.

It is the program's own code, evaluated in another environment, where a value can be unknown: a variable of a
function around `phagy` or inside `e`. Operatives cost nothing afterwards, if their operands and environment
are known. `e` can use what is defined above it, and files in `use`.

A call that comes back to itself with the same known arguments becomes a function of the unknown ones, written
once. So does a large call that is met a second time, so a state that many ways lead to is not written for each of
them. A call can also keep coming back with other arguments, and never end. It is suspect when they are over three
times as large as the first, or like those of a call around it, but for larger numbers, continuations that go on with the
ones before, or, if nothing else is known, longer lists. Such a continuation is unknown from the start, so it is written once, as a
function, and not at every way out of the recursion. A function is known by its code and what it has captured, so one that is
made again and again, like the next step of an automaton, is still the same. Of what is known otherwise, only what grows is given up: a program stays
known to its interpreter, however long it is. What is left gives the same results, fails in the same way, and does
nothing twice that was done once. But:

- A loop that uses only known values and never ends doesn't end here either, even where the program wouldn't
  reach it. The same goes for calling something known that isn't a function.
- What is left can be much larger than the program, and take long to make: each way through its unknown `if`s has
  code of its own, with all that comes after it if that is a function it is given. To avoid that, leave that function
  unknown: `phagy (\k -> walk tree k)`, and call the result with it.
- A number that only grows, such as a position in a program, is soon unknown. The demo's interpreter goes through
  the program itself instead.
- What is known about a value is lost after an `if` on something unknown, unless there is a function in it: then all that comes
  after goes into both ways. An interpreter in continuation-passing style, like the demo's, never loses it.
- `attempt` is evaluated too: after each step in it that may fail is an `if`, and what comes after a fault is in one of its ways.
- So are `shift` and `reset`, if a definition or a λ of the program has the `shift` in it. In the operands of an operative that
  isn't a macro, and in what `attempt` does after a fault, it is unknown what `shift` gives, and evaluating a loop of that may
  never end. An unknown function that is called in a `reset` is taken not to `shift` itself.
- An operative can't be left over, nor an environment, unless it is a definition of a file: that one is left as its name, and
  as it can change, nothing in it is known. Functions for keywords, such as `fresh`, always are left over.
- Instructions of `wasm/machine.hypha` are calls that are left, even if all their arguments are known.
- It is for hypha, not for the languages of `UΠ/` and the theories on it, whose definitions are of another kind.

`phagy/phageskein.hypha` does this to functions of ϝ, as values: `phageskein f` is `f` with the functions it calls
unfolded in it, and `left_of place x` is code for the one named `x`. It needs no scopes, so it works on hypha's own
translator. Functions are taken to stay what they are; any other global can change. What it leaves has only ϝ's own
forms, which are easy to compile, but ϝ runs it no faster than before: the parser takes up to a third longer.

## Example

In [`demo.hypha`](demo.hypha), `run` is an interpreter for a small language with loops. An expression is a number, a variable's
name or `[operator, left, right]`; a statement is `["set", name, expression]` or `["while", expression, statements]`. Its argument
`next` is what to do with the variables afterwards. `factorial` is this program:

    r = 1; while 0 < n: r = r * n; n = n - 1

Partial evaluation of an interpreter compiles: nothing of `run` is left in this but the loop.

    def compiled = phagy (interpret factorial)
    compiled 5                              // 120

## How it works: phagy.hypha

Partial evaluation is running the same code in another environment, `root`, where some values are unknown: only code for them is
there. What needs one becomes code too. A name is unknown if it is a variable of a function around `phagy`.

An unknown value is a function noted `[code, true]`: applying it writes a call. Any other function noted `[code, false]` can be
written as that code. The rest are open: they are written by applying them to something unknown. An open function noted
`[false, false, d, args]` is the definition `d` with some of its arguments.

**State.**

| | |
|---|---|
| `scope` | where to complain, or false if a value is wanted, and not code: then what needs code is `stuck` |
| `count` | of variables made |
| `guard` | how many ifs and λs that may never run are around |
| `active` | for each definition, its calls being evaluated: `[shape of the arguments, name or false, guard]`, innermost first |
| `loops` | calls to treat otherwise: `[code, outline of arguments, false for a loop, or what to give up in them]` |
| `shared` | functions written for loops, that can be used anywhere: `[[code, outline], name]` |
| `written` | their definitions |
| `met` | large calls that were evaluated once: `[code, outline]` |
| `floor` | the guard where the function being written starts: nothing further out can start over from in it |
| `files` | environments with the definitions of a file; see below |
| `cut` | functions that were met inside themselves; see below |
| `handler` | in `attempt`, what to do with a fault here, or false where a fault is left to the code around |
| `givers` | the unknown `if`s that gave a function |
| `function` | how `lift` writes a function |

`keeping xs go` is `go 0`, and then these fields are as before. `tried go` is `go 0`, or what stops it, starting over as long as
that is up to this place; `again guard` says to start over what is inside that many ifs and λs.

**Writing code.** `lift v` is code for a value. `residual c` is for code whose value is needed here: it gets a name in the code around
it. `inside_that go` is `tried go`, one `if` or λ further in, and `apart a` is for code of what may not run, or runs later. `named x c b` is `let x = c: b`, with `c` put in its place if that
changes neither what is evaluated nor in which order. To know that, `seek x c` says `"found"` if `x` is evaluated before anything
that matters, and `"pass"` if nothing in `c` matters. `harmless c` is a call of a primitive that can't fail, or that needs more
arguments.

**Both ways.** What comes after a step is a continuation, and `split c yes no` writes an `if` with it in both ways (Danvy and
Filinski 1990). `choice` does that if one way gives a function, as code for that would hide what it does. It is only found out by
trying, once for each `if`. Otherwise the ways are code of their own, and what comes after is written once.

`attempted go bad` does it for faults. Of code in `go` that can fail, `guarded c handler` leaves

    let t = attempt (\_ -> [true, c]) (\why -> [false, why]): if t.head | ... | ...

with what `bad` gives, and what comes after that, in the second way. In code that is apart, such as an `if` with no function in it,
nothing is known of the `attempt` around it, so there it is the whole of that code that can fail.

**The rest.** `shift` needs what comes after it. The host's continuation would do, but nothing can be known about that, so no loop
would ever be seen to come back. So in a `reset` or an `attempt` that may come to a `shift`, code is evaluated by `step c e k`,
which gives `k` the value of `c` in `e` (continuation-passing style: Fischer 1972; defined for `shift` by Danvy and Filinski 1990).
Only code that may come to a `shift` is taken apart, all else is evaluated as before. When it is, `k` is a λ of the program: what
is left of the code around `c`, with `%got` for its value. As a function it is then compared like any other. For

    def m = receive p
    send to m

that is `\%got -> going (def m = %got; send to m) %rest`, where `%going` is `step`, and `%rest` the `k` further out.

| | |
|---|---|
| `may_shift v` | could calling `v` come to a `shift`? That is so if its code, or what it captured, has one, however deep |
| `is_step c e` | could evaluating `c`? |
| `frame c e k` | the λ for what is left, `c` |
| `in_turn cs functions e k` | code in a row, after these definitions of functions |
| `still functions cs` | those again, if they use what is defined in `cs`: each frame has its own environment |
| `operands form cs vs e k` | a call, or a list, with `vs` evaluated already. They get the names `%a0`, `%a1`, ... |
| `called vs k` | the first of `vs`, called with the others |
| `twin f k`, `twin_of d` | the same function, or definition, but giving `k` its value. A twin of a definition gets `k` as its last argument |

**Calls.** A definition is `[code, function, name or false, id, plainly]`: its λs, their value, code for it if it is at the top of a
file, and what it is in `plain`. A call is evaluated, unless it comes back while it is. Then evaluation starts over, and a function
of what is unknown in its arguments is written for it. So it is for a large call that is met again elsewhere: many ways can lead to
one, and it is written at most twice. These are the program points of Bulyonkov (1984), but for the first copy.

Nothing can go wrong before an unknown `if` or a λ: a call that comes back without one would never end anyway. So the rest is only
asked about after one.

A call might also come back with other arguments, without end. It can't if they stay small, counting what functions have captured,
and are never alike. So it is suspect if they are much larger than the first time, or like those of a call around it, but for
larger numbers, functions that have captured the ones before, or, if that is all it knows, lists with the ones before in them.
Nothing is gained by knowing a function like that, but code that repeats what it does at every way out: evaluation starts over from
the other call, with the function unknown. In any other case, what differs and isn't smaller is given up here. In a function
with the same code, that is only what differs in what it captured: a counter in an actor, say, and not what the actor does.
If the other call is a function that is being written, that one is written again as a call of the one that knows less.

Most calls only pass on what is unknown in their arguments, if there is any. ϝ evaluates those as they are, with definitions that
are kept for that, in `plain`. What needs to know something unknown fails there, as does what uses a name that isn't in `plain`,
and the definition is evaluated here from then on: `not_plain` has those that failed.

| | |
|---|---|
| `call_apart d args` | a call that has to be evaluated with what is unknown in mind |
| `done_plainly d args` | `[what the call gives]`, or false |
| `known_in x d args` | what is said about this call in the field `x` |
| `noticed d args before v` | `v`, for a call that made more than a hundred variables if the count was `before` |
| `within d args entry` | evaluate a call, knowing that it is being evaluated |
| `function_for d f args shape write` | the definition of a function `f` for such a call |

**The same function.** Two functions are the same if their code is, their file, and what they have captured: the values of the names
in their code that aren't their own, or their file's. Bondorf's Similix (1991) compares closures like that. `laid v` is the shape
of `v`: `v` with, for each open function in it, `[made, [code, file, number of arguments it has, again], captured, size, holes]`,
where `again` says how many functions further out it was met before, if it is in itself, or else how much it has captured. What a function has captured is kept in
the environment it was made in, unless it was `cut` short at a function further out. What a compiled function captured isn't known,
so it is only the same as itself. A primitive with one of its two arguments is known by that.

| | |
|---|---|
| `holes shape` | the unknown values in it, each once |
| `numbered shape` | with a number in place of each, in `hole`: two that are the same stay the same, so a function gets one of them |
| `outline shape` | that, and all compiled functions alike, as they are made again when evaluation starts over |
| `size shape` | a function is one larger than what it has captured, and a number than itself: a list of zeroes grows too |
| `contains a v` | is the function `a` captured in `v`, however deep? |
| `related p a b` | are these the same, but where `p` says that they may differ? |
| `common old v` | what to give up in `v`: a tree like the shape, with `kept` or `vague`, a function for what is there |
| `changed how v` | `v` with that done. Functions that have captured something it changes are made again, in an environment of their own |

**Primitives** are written `%name`, until it is clear what `name` means where the code goes. `primitives` has, for each,
`[number of arguments, can't it fail?, name]`. In `alike`, what is unknown is only maybe the same, even as itself: NaN isn't.
`instruction` is for those of [`wasm/machine.hypha`](../wasm/machine.hypha), which are known, but what they do isn't. `map`, `append`,
`any` and `filter` are evaluated like any program, so a known function is written into them.

**Files.** The definitions of a file are evaluated like this too, once for each program. `files` has
`[program, scope, environment, the expressions evaluated there]`. `about` says what a file's environment is about: itself, the
program's scope, its own, the path between them, which is what each `use` calls the next, or false for `root`; and what is kept of
it in `plain`. It is in an environment outside, so that `use` doesn't take it along. `from e names` is the file they lead to, from the
one `e` belongs to.

**The keyword.** `tidy s c` puts the shortest names that mean the right thing in `s`.

## How it works: phageskein.hypha

`phageskein f` is digamma's function `f`, made again from what is left of its code when the functions it calls are unfolded in it,
and all that is known has been done. `phagy` does that for hypha's code, and `core` makes such code from digamma's: macros are
expanded, patterns are taken apart, and a function gets one argument, the list of all. Global functions are taken to stay what
they are. Any other global is unknown, since it can change.

**Digamma's code to phagy's.** In `core c e own found`, `c` is code of `e`, in functions with parameters `own`, and `found` gets the
globals in it. `taken ps v body` is `let ps = v: body`, for a tree of names. `shapes` has the parameters each function had, by the
name of its argument. `strange` stands for what has no code: an operative of its own, or a definition inside.

**Globals.** What a global is while evaluating is in `place`: a function to unfold, a primitive, or code for its name. `place_for`
has the globals' values, what they are here, and what they refer to. If `unfold` is false, macros are only expanded.

A function with patterns for parameters is unfolded if anything is known, since digamma takes patterns apart itself, faster than
`head` and `tail`. One that calls itself is unfolded if it is given a known function. Knowing only a number there gains little,
and never ends if what it returns calls it later.

**What is left, as digamma's code.** `written v` is a function with the parameters it had, if they are known, and `arguments ps` has
parameters and unknown values for them. `raw_body` writes definitions, so that a function has one environment: names are all
different. `left v` is the code of the function `v`, and `left_of place x` of the one that `x` means.
