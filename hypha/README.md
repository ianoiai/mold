# hypha

A small functional language, as keywords for [`fruiting/`](../fruiting) and functions to run with.

| File | |
|---|---|
| [`start.vau`](start.vau) | what is there before hypha: ϝ's functions by hypha's names, and a loader for `gen/` |
| [`hypha.hypha`](hypha.hypha) | the command: runs, rewrites, translates and compiles files |
| [`language.hypha`](language.hypha) | the language |
| [`prelude.hypha`](prelude.hypha) | operators, with their precedence, and `$`, `∘`, `∧` and `∨` |
| [`lists.hypha`](lists.hypha) | the prelude, and what most files want of lists: `⌷`, `last`, `take`, `split`, `zip` and others |
| [`ops.hypha`](ops.hypha) | what `infixl`, `infixr` and `infix` mean |
| [`litmus.hypha`](litmus.hypha) | examples that must hold, by [`litmus:`](../litmus) |
| [`hypha-demo.hypha`](hypha-demo.hypha) | the language without operators |
| [`ops-demo.hypha`](ops-demo.hypha) | the language with them |
| [`inuse.hypha`](inuse.hypha) | the notation, extended for a file or a block |
| [`keys.hypha`](keys.hypha) | a key for each definition, made of its code |
| [`memo.hypha`](memo.hypha), [`litmus-memo.hypha`](litmus-memo.hypha) | answers that are kept, with what they depend on, and examples |
| [`litmus-keys.hypha`](litmus-keys.hypha) | what changes a key, and what doesn't |
| [`litmus-elsewhere.hypha`](litmus-elsewhere.hypha) | those about records of another file |

    node spore/spore.mjs gen/hypha.vau file.hypha                run it
    node spore/spore.mjs gen/hypha.vau --rewrite file.hypha      print it as S-expressions of ϝ
    node spore/spore.mjs gen/hypha.vau --translate file.hypha    print what gen/ keeps of it
    node spore/spore.mjs gen/hypha.vau --wasm file.hypha f ...   print a program as WebAssembly
    node spore/spore.mjs gen/hypha.vau --js file.hypha f ...     the same, as JavaScript
    node spore/spore.mjs gen/hypha.vau --left file.hypha f ...   print what of f ... can't be compiled for it, and why
    node spore/spore.mjs gen/hypha.vau --keys file.hypha ...     print the key of each definition, its file and its name
    node spore/spore.mjs gen/hypha.vau --stale program file ... print what `gen/made` keeps, and the files whose translation is old

The `main` of a program gets the functions of the files `f ...`, which are loaded for that or have a translation.

## Examples

From [`hypha-demo.hypha`](hypha-demo.hypha), without operators:

    def fact n
      | == n 0 = 1
      | ⊤ = * n (fact (- n 1))
    fact 5                       // 120

    macro or2 a b = (λ t → if t | t | b) a
    def t = 5
    or2 ⊥ (or2 ⊥ t)      // 5

From [`ops-demo.hypha`](ops-demo.hypha), with them. Names can be operators too:

    infixl +++ ~over + ~under *
    def +++ a b = a * 10 + b
    1 + 2 +++ 3 * 1              // 24

    infixl minus ~like +
    def minus a b = a - b
    10 minus 3 - 2               // 5

    (+ 1) ∘ (* 2) $ 5            // 11

## Symbols

| | |
|---|---|
| `⊤`, `⊥` | true and false. A last alternative is `⊤`, as nothing else is left |
| `¬ a`, `a ∧ b`, `a ∨ b` | not, and, or. `¬` is a function, so it takes one term: `¬ (a ∧ b)`. The others look at `b` only if they need it |
| `a ≠ b`, `a ≤ b` | `¬ (a == b)`, `¬ (b < a)` |
| `x ∈ xs` | is something in the list equal to `x`? |
| `n⌷xs` | what is at place `n` of the list, from 0. `(⌷ n)` is that for any list, and `1⌷0⌷xs` is `1⌷(0⌷xs)` |
| `λ x y → a` | a function |

`⊤`, `⊥` and `¬` are tokens of their own, so `¬⊤` needs no space, and they are not infix. `∈` is Peano's (1889), `∨` is from Whitehead and
Russell (1910), `∧` and `¬` are Heyting's (1930), and `λ` is Church's (1932). `⌷` is Index in the APLs that came from Iverson's notation
(1962), most of which count from 1. It is in `lists.hypha`, and binds tighter than arithmetic. In the theories, `⊤` can be a
type, as in Agda (Norell 2007), and then hides this one: a proposition that is true, and a type with a proof.

## Files under a name

`use "file.hypha"` brings all names of a file. `use m = "file.hypha"` brings one, and `m.x` is the `x` of that file:

    use old = "one/list.hypha"
    use new = "two/list.hypha"
    old.length xs == new.length xs

`m` is a value, the table of what the file defines: `rows m` lists it, and a function can take it. Only a name that `use` made has such fields;
in `f m = m.x`, `m.x` is `(x m)`, as below. A file's own modules can be reached, as in `m.n.x`. Operators and keywords only come
without a name, since they change how the rest of a file is read.

Modules with names of their own are Mesa's and Modula's (1970s), and modules as values are Pebble's (Burstall and Lampson 1984). Environments as
values, which these are, are Kernel's (Shutt 2010). In the theories, a name can stand for a file with [what it is given](../U/Π/README.md#what-is-given).

## Fields

`x.f`, without spaces, is `(f x)`, for any function `f`, as in D (Bright), Nim (Rumpf) and Koka (Leijen). It binds
tighter than a call, so `g x.f y` is `g (f x) y`. This is the notation's, so it also works in the theories, and in
patterns: `n.suc` is `(suc n)`. With spaces, `.` is an operator like any other, and nothing defines it yet.

`record` names the places in a list, in hypha:

    record binder:
      symbol_of        // comments fit here
      type_code level

    def b = binder x a 0      // [x, a, 0]
    b.level                   // 0

A field is a function, as in Hoare's records (1965), so `map level bs` works too, and lists made elsewhere can be read
with it. Nothing checks that a value is of some record. Two records can share a field if it is in the same place in
both; otherwise that is an error, also between a file and those it uses. A variable or definition with a field's name
hides it, and a field hides what had its name before, such as hypha's `variable`, also in files that use this one.

## Lists by their shape

Where a name can stand, in a function, `def` or `let`, a list of names can stand too, and `_` is what isn't wanted:

    let [q, r] = divided n 16: digit q ++ digit r
    map (λ [x, _] → x) pairs

`…xs` at the end of a pattern is the rest of the list, so `[x, …xs]` is its head and its tail, and `…_` is a rest that isn't wanted:

    def sum xs = match xs
      | [x, …xs] = x + sum xs
      | [] = 0

`match` chooses by shape. A pattern is a list with names, texts, numbers and patterns in it, and fits a list as long as
that with the same texts and numbers, or at least as long if the pattern ends in a rest. After `∧` comes a test that can use the names. An alternative that doesn't start
with a list is a test, as elsewhere, so both can be mixed:

    def size c = match c
      | kind c == "symbol" = 1
      | ["let", _, v, b] ∧ simple v = size b
      | ["if", c, a, b] = size c + size a + size b
      | ⊤ = 0

Patterns are from Burstall's NPL (1977) and Hope (1980, with MacQueen and Sannella). The rest is from
Edinburgh's Prolog (Warren, Pereira and Pereira 1977), where it is `[X|Xs]`. Outside of `match` nothing is
checked: `[a, b]` reads the first two places, as a record's fields do.

## Alternatives after definitions

Alternatives can follow the block of a definition, and use what it defines:

    def sign x:
      def y = x - 1
    | y < 0 = "small"
    | ⊤ = "large"

## Extending hypha

`macro f a b = ...` delays its arguments. `keywords "file"` goes further: it runs a hypha file while
rewriting, and takes its list `keywords` of `[name, function]`. Each function gets a scope and the terms
after the keyword, and returns `[expression, unused terms]`; [`septa/counting.hypha`](../septa/counting.hypha) is a small example. Either
kind is an infix operator once an `infixl`, `infixr` or `infix` line names it.

These functions are for such files:

| | |
|---|---|
| `fruit s ts`, `term s ts` | rewrite as much as possible, or one term: `[expression, unused terms]` |
| `expression s ts`, `group s g`, `block s b` | rewrite all of it: an expression |
| `enter s` | a scope inside `s` |
| `variable s x`, `declare s x f` | make `x` a variable, or a keyword |
| `evaluate s e`, `assign s x v` | run code while rewriting, and give names values for it |
| `reference "x"` | an expression for this file's `x`, usable anywhere |
| `module s "file"` | a scope inside another file, for text that belongs there |
| `complain s why` | stop, with the file and line |
| `%using s theirs ts` | what a file may define for `use "file" ts`, as `U/Π` does; `theirs` is the scope of that file |
| `%member s m x` | what a file may define for `m.x`, and with `⊥` for `m` alone, as `U/Π` does. `seen_there s m x` is `s`, but with that `x`; `module_named s t` is the module that a term names, if any |
| `top s`, `used s "file"` | the scope of the whole file, and of one it uses |
| `expressions s` | what the file was rewritten to, up to here, the last line first |
| `agree s t x` | does `x` mean the same in both scopes? |
| `name`, `symbol`, `kind`, `show`, `fresh` | look at terms and values, and make new ones |

Keywords named `%apply`, `%literal` and `%line` are asked for every call, every number or string, and every
line that is just an expression.

## ϝ in hypha

`ϝ x y e → b` is an operative: `x` and `y` are its operands as code, already rewritten to S-expressions, and
`e` is the environment it is used in. `eval c e` runs code. An ordinary function that is given an operative
passes on its own code, so this is for programs about code. `operative f` is one that gets all its operands at
once: `f xs e`, with `xs` a list.

`reset (λ _ → e)` and `shift (λ k → e)` are ϝ's, as functions, and so are `noted f x`, `note f` and `closure f`.

## How it works: ops.hypha

This is written in plain, prefix hypha. A fact is `[keyword, operator, "~", kind, target, ..., "~", kind, ...]`.

| | |
|---|---|
| `pick kind now terms` | the targets listed under `~kind` |
| `edges facts` | pairs `[tighter, looser]` |
| `rep facts o` | follow `~like` to the operator naming the node |
| `over es a b` | is there a path from `a` down to `b`? |
| `decide facts a b` | compares classes, resolving each operator once |

## How it works: language.hypha

`hypha` is the scope every hypha file starts from, and `runtime` the environment its rewritten expressions are evaluated in.

**Keywords.**

| | |
|---|---|
| `ϝ x y e → b` | gets its operands as code, one at a time, then the caller's environment |
| `macro` | a function of delayed arguments, under a name of its own |
| `record p: a b ...` | `[a, b, ...]`, made by `p a b ...`, and functions `a`, `b` ... to read it. Records can share a field where it means the same: the same place in the list |
| `syntax` | does nothing more, as the parser has already applied it |
| `grammar` | each keyword it names records its terms as a fact |
| `keywords` | a file whose list `keywords` pairs names with functions, run while rewriting |

A file's record can have `first`: what every function written after that does first. Keywords can set it, as `counted` in
[`septa/counting.hypha`](../septa/counting.hypha) does.

**Patterns.** `parts_of` lists the names of a pattern with the code that reads each, and `checks_of` the tests that it fits. Both are
code with `head` and `tail`, so compilers and `phagy` need to know nothing of patterns.

**Modules.** A module is `[scope, environment]`, and `load_hypha` loads each file once. Its translation may be kept in `gen/`, as
a stamp, what was read, its declarations and its code: a row of a memo (see memo.hypha below), with the file as the question. What was
read is its text and the stamps of what it uses, each with its name, and the row counts while they `stand`. They are asked in that order, so a
file that no longer uses another doesn't look for it. The stamp, by `stamped`, covers what came of that: the code, the declarations without the
numbers of their lines, and the stamps of what it uses. It is the one that other files and compiled functions go by, so a comment, or lines
that moved, stops at its own file. Mokhov, Mitchell and Peyton Jones (2018) call that early cutoff; Shake (Mitchell 2012) has it.
`declarations` is what `announce` needs of a file, without the bodies. A file can define `keywords` and use it.

`own`, in `start.vau`, has what only this file sees: its name, `reference`, to name something in it from elsewhere, and `module`, a scope inside
another file, for reading text of someone else's in it. `language.hypha` looks `own` up when it runs, so that it isn't compiled: the
compiler reads `reference` and `module` from their `closure`, and what compiled code makes has none.

**What rewritten programs can use.** `start.vau` puts most of it in `runtime`, where `two` and `three` make a function take its
arguments one at a time, and `language.hypha` the rest. A program sees only the names that `hypha` has as variables. The others
are for files that say so, as in `host char part`, a keyword from [`spore/host.hypha`](../spore/host.hypha). Names with `%`
are for what fruiting and keywords write:

| | |
|---|---|
| `(%from file name)` | what `name` is in that file |
| `(%of file ... name)` | the same, where each file is as the one before means it |
| `(%module file)`, `(%in m name)` | what that file defines, as an environment, and what `name` is in it |
| `(%runtime name)` | that function, whatever the program calls by that name |
| `(%typed t x)` | an expression carrying a type |
| `(%constant v)` | a value already computed |

`stem` is a name without what follows `%`, and `fresh` gives a number never given before. In functions for keywords a scope comes
first, and results are `[expression, unused terms]`.

## How it works: start.vau

Hypha is written in hypha, so something else has to load it: `start file` takes the translation of a file from `gen/` and
evaluates it, without a look at the source. `started` has these files. Until the language is there, `values_of`, which `use`
goes through, is `start`; then it is `load_hypha`. That takes a file from `started` only if its translation is not old. So a change
to `lists.hypha` is seen by the programs that use it at once, but by hypha itself after `./build`.

`gen/hypha.vau` is this file with a last line that starts `hypha.hypha`, and `gen/agar.vau` one that starts `agar.hypha`: `run` calls
the `main` in them. Smalltalk-80 (Goldberg and Robson 1983) keeps an image to start from; here that is text, made again by each build.

`version` says which language this is, by the translations of all files it is made of. A compiled function is only used with the
`version` it was made for, since every file calls functions of the language, such as `filter`, without a `use`. In the middle of
a build some of these translations are new and others old, and then nothing compiled is used.

## How it works: hypha.hypha

`functions` has the names of the functions among definitions. `to_compile` has, for each file, what says that it is this one, its
environment, and its names. In `program`, `for` is what makes it: `wasm_for` or `js_for`, in its file.

## How it works: memo.hypha

A memo is one table: a question, its answer, and what was read on the way, each with what that gave. Questions and answers are any
values, and `rows_in` lists them, so if they can be shown, a run can start from what the last one found. `ask m q again make` gives what
`q` gave, or `make q`. An old answer counts if `again` gives the same for all it read. Whatever `make` takes from outside has to
go through `has_read`, and `ask` does that itself for a question inside another. So a change goes only as far as
it makes a difference. What takes its answers apart uses the same steps: `reads_nothing_yet`, `recalled`, then `still` or `answered`. `stands` is the
test alone, for rows that are kept elsewhere, as those in `gen/`.

Michie (1968) has memo functions, and keeping what was read with an answer is in Acar's self-adjusting computation (2005) and, for build
systems, in Shake (Mitchell 2012); Mokhov, Mitchell and Peyton Jones (2018) call such rows verifying traces.

## How it works: keys.hypha

The key of a definition is a digest of its code, with the keys of other definitions in place of their names, and places in place of
the names of parameters. So comments, lines moved, and other names change no key, and a change in what a definition uses does, however
far away. Naming code by a hash of it, with hashes for what it uses, is Unison's (Chiusano and Bjarnason, from 2013), and places for
names are de Bruijn's (1972). As there, definitions that need each other get one key together, found by Tarjan's algorithm (1972),
and each adds its place in it. That place comes from the order of their digests, not from the order in the file.

`pieces` is the code as texts, and lists of definitions where a name means some. A name with more than one definition in its file
means all of them. Names from `runtime` stay names. A line that is just an expression has a key too, with `""` for a name.

A key says what the code is, not what it finds when it runs. `(eval (symbol "x") e)` looks up a name that no code has, and what `put`
adds to a table changes no key of the functions that read the table. A name can also matter in itself: `phagy` looks for
the name `ahead`, which has the key of `stay`, as both give back what they get.
