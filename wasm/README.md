# wasm

Hypha programs as WebAssembly or JavaScript, the interpreter in [`spore/`](../spore) among them.

| File | |
|---|---|
| [`machine.hypha`](machine.hypha) | what such programs are made of |
| [`struct.hypha`](struct.hypha) | the keywords `struct` and `wasm`, which define it |
| [`core.hypha`](core.hypha) | functions of ϝ, as they are after loading, made simple enough for either language |
| [`wasm.hypha`](wasm.hypha) | WebAssembly for that |
| [`js.hypha`](js.hypha) | JavaScript for that |

## Compiled code

`gen/spore.wasm` is all that runs: the interpreter, and with it, compiled, the functions of the parser, the checkers and
the compiler. It is WebAssembly with garbage collection and tail calls, and only needs WASI (preview 1). `spore/spore.mjs`
gives it that in node. There is no other implementation: `gen/spore.wasm` makes the next one, which takes `./build` 7 seconds,
and `./check` that it makes itself. `--js` writes the same as JavaScript, which runs with
`SPORE=/path/to/it.mjs`, and makes the same `gen/spore.wasm`, so either is enough to start from. The first one
was made by an interpreter written in JavaScript by hand, which is in git.

    node spore/spore.mjs gen/hypha.vau --wasm program.hypha file ...  > program.wasm
    node spore/spore.mjs gen/hypha.vau --js program.hypha file ...    > program.mjs

A program is hypha on `wasm/machine.hypha`, whose instructions are functions, with their code in both languages next to them.
Only what `main` uses is in the result: printing a line takes 2 KB. If the program is an interpreter like `spore.hypha`,
its `main` gets the functions of the files.

`wasm/core.hypha` compiles functions of ϝ as they are after loading, so names are looked up and macros expanded by running
them. It knows nothing of either language. A function that takes its arguments one at a time gets them all at once where it
is called with all. One that calls nothing but others like it, or itself at the end, returns as usual; the rest get a continuation (Steele 1978),
so neither calls nor returns grow a stack, and `shift` gets past all of them. A function with an operative that isn't a macro, such as
one made with `ϝ`, is left to the interpreter. `--left` prints which ones, as nothing else would tell but the time it takes, and `./check`
that there are none in the files of `./build`.

The definitions of a file in `gen/` are taken from `gen/spore.wasm` if that was made from the same text, after the
same files. Without them everything still works, about 5 times slower. A function made by compiled code has no `closure`.

## Programs: machine.hypha

An int fits in 31 bits. Everything else is as it is in hypha, but `==` only knows if two things are the same one, and `+`, `-`,
`*` and `<` are for ints. Text is bytes: UTF-8.

Linear memory is for talking to the system, by `from_memory` and `to_memory`, and for tables that a program changes a lot: `word_at` and `set_word`
are for ints of 32 bits. `more_memory n` adds `n` pages of 64 KB and gives how many there were. Nothing frees them. Node 22 can crash
in a write if a program has added more than about 64 MB.

Patterns, as in `def [a, b] = xs`, take lists apart with the program's own `head` and `tail`. `match` needs `kind`, which isn't here.

**Keywords** for these programs are lines of names, as definitions:

| | |
|---|---|
| `struct p: a b` | makes `p a b`, `is_p x`, the fields `x.a` and `x.b`, and `set_a x v` |
| `struct p a:`, and lines `b c = []` | makes `p a`, where `b` and `c` start as `[]`. What they start as can use `a` |
| `wasm int int → test: < "48" "a<b"` | makes `<` an instruction, or more of them: a line for each |

An instruction is a function that does nothing, noted `["wasm", types, type, bytes, JavaScript]`, or with a list for what depends on
the program. The JavaScript of one can name `run` and `to_word`, below, and one with `""` for its bytes is only for JavaScript.

**Functions.** A function takes up to 3 arguments, or a list if its arity is 0. If it isn't clear which one is called, that is
decided here (Marlow and Peyton Jones 2004): `exactly` is a call with as many as it takes. `call_all` is for what isn't a function:
an error, unless the program has its own. So is `uncaught` for a fault that nothing catches, and a program can have its own of
`described` too.

**Continuations.** `returning` is what the function it is in returns to, and `resume k v` returns `v` there instead. That is enough
for Danvy and Filinski's shift and reset (1990), with a list of what is around each reset (Felleisen's metacontinuation).

`attempt go bad` is a reset, and `bad why` if something is thrown in `go`. `throw` ends plain functions too: what runs the program
catches it, and calls `caught`. In what a program lets out of `attempt`, faults are for whoever resumes it.

## How it works: core.hypha

This starts from functions of ϝ, as they are after loading: `closure` has their code and environment, so names are looked up,
macros expanded, and functions that take arguments one at a time get them all at once where they are called with all. What is left
is one of

| | |
|---|---|
| `x` | a variable |
| `["constant", v]` | a number, a string, ⊤, ⊥, `[]` or void |
| `["global", u]` | a value that is made once, at the start |
| `["function", u]` | a function, as a value |
| `["call", u, args]` | a call of one, with all its arguments |
| `["do", instruction, args]` | an instruction of `machine.hypha` |
| `["fn", x, xs, c, n]` | `λ xs → c`, which is `x` in itself. `n` is its arity: 0 if `xs` is one list of all arguments |
| `["let", x, c, c]`, `["if", c, c, c]` | |
| `["global=", u, c, c]` | only at the start: gives `u` its value, and goes on |

**Units.** A unit `u` is a function or a global: an environment with `core`, and for a function `variables`. `unit_for x key later`
finds or makes one, where `later u` adds what it needs, but for `core`. A function without a name in a file is written at once: if it
can't be, nor can what calls it. `strange` says that something can't be compiled. `runtime x` is a function of `spore.hypha`,
and `held x e` the value of `x` in `e` when the program runs.

**Forms.** `own` says what names are inside: `[name, variable]`, or `[name, c, e, own]` for an argument of a macro.

| | |
|---|---|
| `operative_of c e own` | the operative that code starts with, or ⊥ |
| `lambda_of c e own` | `[parameters, code ...]`, or ⊥ |
| `peeled f e own n` | what a function takes, call by call, for `n` calls at most: `[parameters for each, body]` |
| `expanded c e own` | `c` without macros at the start, but for `λ` |
| `owner x v e` | a file where `x` is `v`, which still says what it was made from |
| `lazy` | in `[lazy, unit]`: a value of a program that is compiled without running it |
| `eta groups f` | a function as a value, from its parameters and what it does with variables for them |

**Functions.** `parameters ps` has `[variables, what to define first, own]`, `parts_of ps xs` has `[what to define first, own]`, and
`from_list ps x` has `[what to define first, variables]`.

**Calls.** `more` is for calls to a value, and `known v x gs e own` for a call to the function `v`, which is `x` in `e`. `fitted ps cs`
has arguments for parameters `ps`, or for a variable that isn't used, if there are none. The functions behind those that ϝ has by
name are in the table `primitives` of `spore.hypha`.

**Bodies.** `let_code` is for `(λ ps cs)` applied to `g`. A definition is for what comes after it, and itself. But functions that use
no variables from around them are as good as those of a file, so they can also call each other: `is_closed` finds them.

**A program.** Its definitions are not evaluated: a value is `[lazy, unit]` until the program runs. `uses` finds what `use` means by a
name in a file: `[file, its expressions, the last one first]`. All files share one environment, and one that has a name, as in
`use m = "file"`, gets its own inside it (`file_alone`). A value is made once, also if its file is used both ways. `prepared` is the program in `file`, whose `main` gets the functions of
some files, as `compiled` in `spore.hypha` wants them. Each of those is
`[what says that it is this one, environment, names]`. It gives a call of `main`, after what makes the globals. `done` and `globals`
have the units, the last one first, and `imports` what the program needs of the system.

**What needs no continuation** is `simple`. `is_control` is for instructions that don't come back here. `is_plain f` says that all of
`f` is like that, up to how it ends; of two functions that call each other, neither is. `normal c` is `c` without calls in arguments
or conditions. For that, `split` finds the first argument that does something, before the others, and there is one that needs a
call: `[a variable, what it is, the arguments with it]`.

## How it works: wasm.hypha

A function gets its continuation as an argument, and every call is a tail call (Steele 1978; WebAssembly has them since 2023). So
the stack never grows, and a continuation is a value like any other, made of the variables that what is left to do needs. A
function that calls nothing but instructions, itself at the end, and others like that, is `plain`: it returns as usual, and a
call of it is as good as an instruction.

**Bytes** are trees of strings in hexadecimal, or of symbols, for bytes as they are. `divided n d` is
`[how many times d, what is left]`. `u` and `s` write numbers as LEB128. `raw` keeps the bytes of each string in hexadecimal, as there
are few different ones.

**Types.** The first ones are always the same, as `machine.hypha` knows their numbers: 0 text, 1 mark (⊤, ⊥ and void), 2 float,
3 continuation, 4 what one does, 5 function. `system_type` is for what the system calls, or is called, and these come after all
others. Two structs with equal fields are still different types. Where a type can also be one of the machine's own, as in a
cast, its number is signed, so it is written with `s`.

**Functions.** While one is written, `f` has the places of its variables, `[index, type]`, and

| | |
|---|---|
| `count`, `locals` | how many there are, and their types, but for parameters, the last one first |
| `back`, `own` | what gives the continuation of what is being written, or ⊥ if it is plain, and that of the function |

`place t f` is a new variable of type `t`. `unpacked` gets captured variables from what the function is called with.
`function_value f` gives a global function its usual form, which it needs as a value.

**Loops.** A `plain` function that calls itself at the end is a loop (`looping`): `"loop"` has the function, and `"depth"` how many ifs are around what is being written.

**Numbers in variables.** A parameter of a `plain` function is an `int` or a `text`, not `any`, if every way through it asks for one: `types f`. This is strictness
analysis for unboxed numbers (Peyton Jones and Launchbury 1991). Its callers check it then, so if two arguments are wrong, another may be reported first.
`asked c` has what `c` asks for before anything that can be seen from outside. An int is cut to 31 bits when it is passed, as it was in an `any`.

What is on the stack is `any`, an `int` that fits in 31 bits, a `float`, `long`, a `test`, `text`, a `continuation` or `none`.
`types_of` has, for each, the name, the bits, how to make any of it, and the other way.

`checked t code` is any value as one of type `t`, a name above or `[struct, number of fields]`. What is right already doesn't call
anything, and V8 only sees that a variable needs no second check if the call doesn't come back: `00` says so. A float can be an int.
`checker t` is the function that takes any value and gives it as one of type `t`, or throws.

`value c f` is code that leaves the value of a simple `c` on the stack: `[type, bytes]`. `done` is for an instruction, or a word for
what depends on the program.

**The end of a function.** `ending c0 f` is code that goes on to its continuation with `c0`. `continued x c f` is a new continuation,
which is `c` with its value for `x`: bytes to make it, and to get it.

**The module.** `placed vs at_byte i` has code that makes each string, and its bytes.

## How it works: js.hypha

This writes a module whose default export is a function of what the system calls are, and of memory for them, that runs the
program. A function that isn't `plain` gets its continuation as `k`, and returns what to do next, which a loop does (a trampoline:
Baker 1995 has other ways, and the history). So does a continuation.

That loop is `run`, and it catches what is thrown, so an instruction can give the system a function to call later, for an event:
`x=>run(()=>a.f1(x,()=>0))` calls the function `a` with `x`. A fault there reaches `caught`, as in `main`.

An argument of type `word` is text as a string of JavaScript, or any other value as it is: `to_word`. Text that is written in the
program becomes one at once.

`function_text f` is a function as a value, and `operand t c` is `c` as one of type `t`, or something is thrown. `body_text c back` has
statements that go on to the continuation `back` with `c`; for a plain function, that is ⊥.
