# UΠ

A type checker as hypha keywords: Martin-Löf type theory, with data types, and recursion that must terminate.

| | |
|---|---|
| `U` | a universe; its level is [found](#levels) |
| `Π (x y : A) (z : B) → C`, `A → B` | functions: `λ (x y : A) (z : B) → c`, and `f a` |
| `def x : A = a` | a definition; see [below](#definitions) |
| `data D: ...` | a data type; see [below](#data-types) |
| [`litmus.hypha`](litmus.hypha) | examples that must hold |
| [`lists.hypha`](lists.hypha), [`litmus-given.hypha`](litmus-given.hypha), [`litmus-given-once.hypha`](litmus-given-once.hypha), [`litmus-given-larger.hypha`](litmus-given-larger.hypha), [`more-lists.hypha`](more-lists.hypha), [`litmus-modules.hypha`](litmus-modules.hypha) | something [given](#what-is-given) for a whole file, and examples of using it |
| [`monoids.hypha`](monoids.hypha), [`adding.hypha`](adding.hypha), [`litmus-signatures.hypha`](litmus-signatures.hypha) | a file that is a [record](#a-file-is-a-record) for another one |
| [`added.hypha`](added.hypha) | a unit type and a keyword from outside, for examples |
| [`litmus-added.hypha`](litmus-added.hypha) | examples of what other files add |

A line that is just an expression shows its normal form and its type.

| File | |
|---|---|
| [`Π.hypha`](Π.hypha) | use this one to write typed programs. It has `ℕ`, which numbers are short for, and `+` and `*` on it |
| [`rules.hypha`](rules.hypha) | the keywords |
| [`values.hypha`](values.hypha) | values, normal code, and what types mean |
| [`levels.hypha`](levels.hypha), [`least.hypha`](least.hypha), [`litmus-levels.hypha`](litmus-levels.hypha) | [levels](#levels) that weren't written, and examples |
| [`record.hypha`](record.hypha), [`litmus-record.hypha`](litmus-record.hypha) | [records](#records), and examples |
| [`gaps.hypha`](gaps.hypha) | what was left out, and what follows for it |
| [`kept.hypha`](kept.hypha) | what was checked before, for [`./again`](#how-it-works-kepthypha) |
| [`cases.hypha`](cases.hypha) | are a function's cases enough, and does it stop? |
| [`print.hypha`](print.hypha) | normal code as text |
| [`closures.hypha`](closures.hypha), [`litmus-closures.hypha`](litmus-closures.hypha) | [another evaluator](#how-it-works-closureshypha), not used to check types yet |
| [`elaborate.hypha`](elaborate.hypha), [`litmus-elaborate.hypha`](litmus-elaborate.hypha) | [a small checker](#how-it-works-elaboratehypha) on that evaluator, an experiment |
| [`more.hypha`](more.hypha), [`litmus-more.hypha`](litmus-more.hypha) | `⊤` on the small checker |
| [`agree.hypha`](agree.hypha) | runs today's tests on the small checker |
| [`say.hypha`](say.hypha) | prints its values and types as today's checker does |

`U/≡/`, `U/□/`, `U/Γ/`, `U/⇓/`, `U/÷/`, `U/μ/` and `U/ν/` are on top of this.

## Definitions

    def x : A = a        def x:        def x : A
                           A             | patterns = a
                           a             | ...

What a definition always takes can stand before the colon: `def f (x : A) : B = b` is `def f : Π (x : A) → B = λ (x : A) → b`. In
cases such an `x` is there by name, and only what comes after the colon has patterns, as in Agda (Norell 2007).

A pattern is a variable, a number or `(c p ...)` for a constructor `c`, whose parameters are left out. A later pattern can
decide what an earlier variable is: in `| _ (app A B f x) = ...` the first is `B`. A constructor that can't make a value of
the type there needs no case: `| _ (cons _ x xs) = x` is all of a function on `Vec ℕ (suc n)`, as in Coquand (1992).

## Levels

    data List (A : U) : U
      | nil : List A
      | cons : A → List A → List A
    def xs : List U = cons _ ℕ (cons _ U nil)

`U` has no number: it is the universe with the least level that will do. First that is 0 everywhere. If a level is too small, the definition is
read again with levels that aren't known: what is asked of them is noted, 菌連 finds the least ones for it
([`菌連/levels.hypha`](../../菌連/levels.hypha)), and with those the definition is checked once more. So how they were found needn't be trusted. What is
printed has no levels either, `xs : List U`, but for an error about two types that are the same without: `expected U 0, got U 1`.

Each use of a name can have other levels than it was defined with, as `List` has above. Then its definition is read again with those levels,
and checked as if it was written twice, so nothing new is trusted for that either. Which levels a use can choose are those in the type of what is
defined, and if it makes types itself, all in it: also those that it has from other names.

Leaving out levels is as old as type theory (Russell and Whitehead 1910); finding them goes back to Huet (1987), and a new choice at each use to
Harper and Pollack (1991). Coq has that since Sozeau and Tabareau (2014).

What is `given` is a part of each definition after it, so a copy has the `given` lines again too, at its own levels: that is how `List` from
`lists.hypha` can hold types. In the file itself there is one `A`, with one level, as for the variables of a section in Coq.

`codata` and `data` from `U/μ/` can have other levels too, with their [library](../ν/README.md#how-it-works) at those. Bridges have the levels they were
defined with at each use. What comes from a copy is another type:
`List` at level 0 and `List` at level 1 aren't equal, also not for `ℕ`.

## What can be left out

    def map {A B : U} (f : A → B) : Π {n : ℕ} → Vec A n → Vec B n
      | nil = nil
      | (cons _ x xs) = cons _ (f x) (map f xs)

What is in `{}` is left out where `map` is called, and found from the types around it; `map {ℕ} suc` gives it anyway, and `map {B = ℕ} suc` only that one. A pattern for it is
left out too, or in `{}`. `_` is for any other argument that can be found, and `λ (x : _) → ...` for the type of `x`. If one can't be found,
that is an error. `{}` and `_` are as in Agda (Norell 2007); leaving out arguments goes back to Pollack (1990).

It is `map` that has `{}`, not its type: a variable takes all its arguments, and so does what a function is given as. `{}` counts in what
`def` and `data` take, and in a `Π` that is the type after the colon.

## What is given

    given {A : U}
    data List : U
      | nil : List
      | cons : A → List → List
    given {B : U} (f : A → B)
    def map : List → List {B}
      | nil = nil
      | (cons x xs) = cons (f x) (map xs)

`given` is for the rest of the file, or of a block. In it, `A` and `f` are just there, and `List` is the one of this `A`. Every definition takes
what it needs of them, and what their types need, before what it takes itself. In another file those are its first arguments, in `{}` or not as
they were given: `map suc xs`, where `A` and `B` are found. A type takes in `()` what nothing after it says, so it is `List ℕ`. Or they are given
once, for all that a file has: after `use "lists.hypha" {ℕ} {ℕ} suc` it is `map xs`, and `A` is `ℕ`.

A file can be used more than once, with other things given, if each has a name:

    use numbers = "lists.hypha" {ℕ} {ℕ} suc
    use types = "lists.hypha" {U} {U} (λ (A : U) → types.List A)
    numbers.map (numbers.cons 1 numbers.nil)

`numbers.List` and `types.List` are one `List`, of `ℕ` and of `U`, as in Leroy's applicative functors (1995). Constructors work in patterns too. A
name for a file isn't a term of the theory yet, so no function can take one.

In the file itself, what is given counts as left out, and is the same one unless it is said: `List {B}`, or `map {A = B} {f = g}`. If the type of
another one depends on that, it has to be said too. A function by cases can't call itself with something else given: then it has to take that itself.
Names that a file has from elsewhere take what they need of what was given there as they do anywhere.

Automath had contexts that definitions are abstracted over (de Bruijn 1970); Standard ML's functors take a structure for all of a module (MacQueen
1984). Taking only what is used is as in Coq's sections, taking all for a file as in Agda's modules with parameters, and its `variable` (2.6, 2019) is for
what every definition may take anew.

## Records

    keywords "record.hypha"
    record Pair {A : U} (B : A → U) : U
      | pair : (one : A) (two : B one)

makes a data type with one constructor, and a function for each field: `one : Pair B → A`, and `two : Π (it : Pair B) → B (one it)`, as a
type can have the fields before it. This is only notation, so a record isn't the same as what is made of its fields again. Types for
records whose fields depend on each other go back to Betarte and Tasistro (1998).

In `x.f`, the type of `x` says which `f` is meant, so records can have fields of the same name, and `x.f` works where `f` itself
isn't known. `f x` is the last `f` that was defined, as ever.

### A file is a record

    use monoids = "monoids.hypha"        has  record Monoid ...  and then  given (M : Monoid)
    use adding = "adding.hypha"          has  Carrier, unit, op, left_unit
    use sums = "monoids.hypha" adding

Where a record is expected, a named file is one, if it has a definition for each field. What else it has doesn't matter. Nothing new
is trusted: `adding` is short for `monoids.monoid adding.Carrier adding.unit ...`, which is checked as if it was written. So the type of
a file is a record type, a file with something `given` is a functor, and functions take files too: `both adding 1 2`. Anywhere else
a file is not a term, as nothing says which of its names are meant.

Signatures for modules, and functors on them, are from Standard ML (MacQueen 1984); Pebble (Burstall and Lampson 1984) had modules as
values that functions take. That one type can show what is in another field, as `op : Carrier → ...` does, is as in Harper and
Lillibridge (1994) and Leroy (1994). Agda makes a record of a module by `record { M }`, with the fields found by name, which is what this does.

## Data types

    data D (x : A) ... : B → U    parameters, then the type of what is left: indices, ending in a universe
      | c : A → D x b               a constructor

A constructor can be written as in its pattern, without parameters, where a `D x b` is expected, as they stand in that type:
`def v : Vec ℕ 1 = cons 0 7 nil`. Agda (Norell 2007) does this always, after Pierce and Turner's local type inference (1998). Here
`cons ℕ 0 7 (nil ℕ)` works too, and is what has a type by itself: so far, that includes what follows `λ`.

## Adding to the type theory

What ϝ is to hypha, `former` is to `U/Π/`: the checker only knows universes and data, and asks a table what any
other type means. Functions are in that table too. A line `read t v k = ...` under `former "≡":` says how to write normal code for
a value of such a type, when two of them are equal, and so on, or adds to what is there; `U/Π/values.hypha` lists
the questions. How a type is formed follows from what it says too: `forming "□" 1` reads one argument, checks it, and
knows which universe the type is in. The other rules are ordinary keywords. `U/≡/interval.hypha` is all that U≡ adds, and
gives functions one more answer, for coercion. The theories don't need each other, so a type theory is a list of files:

    use "U/Π/Π.hypha"
    keywords "U/≡/interval.hypha"
    keywords "U/□/code.hypha"

    Π ─┬─ ≡  function extensionality, quotients
       ├─ □  code
       ├─ ⇓  running, repr
       └─ ÷  irrelevant proofs

Nothing checks these files: a wrong one makes the theory wrong.

A file with more type formers uses `rules.hypha`, says what they mean, and has rules for them as its own keywords. What a type
means is what its former says; see [`⊢/`](../../⊢). What it doesn't say is as for data. The questions here are:

| | |
|---|---|
| `arguments t` | `[type, value]` pairs for the arguments of the type `t` |
| `element t args end` | a value of type `t` that has `args` and waits for more, or else is `end` of its type and `args` |
| `read t v k` | normal code for `v : t` |
| `same t a b k` | are `a`, `b : t` equal? |
| `notation d` | code to print for the normal code of a type, which is the list `d`: `operator "→" a b`, say, or a call |
| `irrelevant` | `⊤` if all values of such a type are equal |
| `wrong` | what something should have been, if it has no such type |
| `pattern s t p` | what the pattern `p` for a `t` is, if it isn't a name or a constructor |
| `apply s f a` | what `f a` is, for `f` of such a type, if it isn't a function |
| `makes s t` | for a type that a constructor can have: the data type `D ...` that `t` is about |
| `respects t` | for a function `f` on that, into the types `u x`: `λ u f →` the type `f` has to take `t` to |

A pattern of another kind is a `read_pattern`, whose shape is `["other", code for a function like match, [], ⊥, [["anything
else", 0, []]]]`.

## How it works: values.hypha

A type is `["U", n]`, data, or `["F", ...]` for a former `F`, such as `["Π", A, function]`. A term is a function, data, or whatever
a former makes of it. The records are for reading them; `form` is what `tag` gives.

| | |
|---|---|
| `["made", x, vs, info]` | data: the type or constructor `x`, with values. `info` is `[universe, t]` for a type, and `[number of parameters, t]` for a constructor, where `t` is the type of `x`. `operands_of` gives `[type, value]` pairs, and works the types out |
| `["stuck", u, t]` | `u`, of type `t`, waits for a variable |
| `type` | the type of a type, in any universe |

**Normalization by evaluation**, after Altenkirch and Kaposi (2016). Normal code depends on a world: how many binders `k` are
around it. They are named `x0`, `x1` ..., so a variable keeps its name in every later world, where the paper needs a renaming. Code
for all worlds is a function of `k`. `quote` takes a value to normal code, and `unquote` takes stuck code to a value. Functions are written
short: `f`, not `λ x → f x`. Both are the same function, so normal code has one of them.

**Equality.** Equal means equal normal code, but little of it is written: values that are shared are equal, others are compared
head first, and only what waits for a variable is compared as code. The values may already mention some `x0`, `x1` ..., so `equal`
starts far away. `same_each` compares the arguments of one head, so while they are equal, so are their types.

**What computes.** `rigid t x info` is the type or constructor `x : t`, waiting for its arguments. `clauses` is a function `f`
by cases, a `clause_of` each, of type `t`. The first case that matches counts, unless a variable is in the way. `matched p v`
gives the variables' values, `"no"` or `"stuck"`, and if `choose` can't choose yet, `waiting_call` is the code for that: only
then are the arguments' types worked out. A pattern is `"x"` or a shape, where `view` makes `["made", ...]` of a value; or a
function, for one of some other kind. A shape's `siblings` are only for `covers`, so a clause's patterns leave them out.

`builtin x` is code for something in this file, and `data v` is code for a list.

## How it works: rules.hypha

After Turnstile (Chang, Knauth and Greenman 2017), a rule rewrites its terms to erased code, and gives that code a type. Types
are compared by running code while rewriting, with variables standing for themselves. The records say what functions here
give each other.

**Expressions with types.** `expect s t e` is `e`, if its type is `t`; a hole decides what it is. What isn't an expression yet is
`unfinished`: a constructor without its parameters (`making`), something that has `{}` (`asking`), or a `λ` that has to know its type. `suits` says if
it can be one of a type, `at_type` makes it one, and `type_of`, `code` and `value` take it as `otherwise`: a constructor with its parameters spelled out,
or gaps for what is in `{}`. `level s e` is for an `e` that must
be a type: which universe is it in? `level_of t` is the same for a type we only have as a value, and `level_in t v` for an argument
`v : t`: 0 if it isn't a type or a family of them. `as_code`, `as_value`, `infer` and `expect` are what the premises and
conclusions of a `rule` are written as.

**What is given.** `gifts` are what is given in a file. They are variables of its scope, and `gifts_in s cs` are those that are free in code, or in
the types of others that are. `finish_given` puts a λ for each around a definition; `cases_given` instead puts patterns before the others, so that what
is given doesn't cost a function its clauses. A data type is made twice (`with_gifts`), because what it needs is only known when it is there. Its name is
declared by `known_as`: where it is used, `said_for` tells what stands for each, which is itself in the same file, what `use` said, or nothing. So
the marks for `{}` can also have a `usual` argument, for when it is left out; its type isn't checked again if all before it are the usual ones too.

**Variables.** Every variable gets a symbol of its own, `x%7` for `x`, so code can move between scopes. `introduce s x u t v` adds
`x : t`, called `u` in code and worth `v`, and `assume s x t` is a scope with a variable `x : t`. `coded s c` is `c`, which can tell equal
things apart, and notes it for `⟨ i ⟩` in [`U/≡/`](../≡).

`typings` has the type of every name in code, for who wants to check code again. `program` has the code of every definition,
for who wants to run it.

**Reading terms.** `telescope` reads `(x y : A) (z : B) ...`, and gives what it `opened`. `words p` is what is in a pair of
parentheses, where 2 is `(suc 1)`. In patterns, all operators are infixr, so `prefixed` makes `(⇒ a (b ⇒ c))` of `a ⇒ b ⇒ c`.

**Values of calls.** The value of `f a` is that of `f`, given that of `a`. So a call, which `call_of` makes for an `f : Π A B`,
remembers it, once it is asked for: otherwise every call around it would run all its code again. It is a fourth part of the
expression, from a scope to the value there. That is only the kept one in the scope where the call was checked, and as long as no
variable was decided since, which patterns do: the value could mention that variable. Whatever decides one must use `decide`,
and `decisions` counts how many there were.

**Rules.** A keyword takes a scope and the terms after it, and gives what it `parsed`. Most rules only need the next `n`
expressions: `reading n f` reads them for `f`. Those with binders get what is under them, from `under_binders`.

`formed s f done left` is the type with former `f` and these arguments, by the only rule there is for it: the former says what
types the arguments have, and so which universe it is in. A later one's can depend on those before, so it is asked again for each,
with nothing yet in place of the rest. `fitting` is `expect`, where a former can say
any universe.

**Universes.** `U n` is in `U (n + 1)`, for n below 1000000: 2^53 and 2^53 + 1 are the same number in hypha. What is in `U 0` is also in `U 1`, as in Luo's ECC (1990), Coq and Agda's `--cumulativity`. `fits t u` asks whether
what is in `u` can be used where a `t` is expected. Usually they have to be equal, and a former can answer it too: for `Π`, results
fit and what goes in is equal, as in ECC. Where that is too strict, `λ (A : U) → F A` will do. Parameters of a data type are equal, as in Agda.

**Cases.** While the cases are checked, `x` itself is opaque; only once they cover everything and are known to terminate does it
get a value. Cases for constructors that make no values of the data type itself come after that: the function must respect
them, and what that means is up to the former of what they make.

A constructor's facts can also be a function from patterns to a pattern, for notation: `data` in [`U/μ/`](../μ) does that.

**Equal indices.** A pattern for a constructor makes two types equal: the one expected, and what the constructor makes. `solve` does
that by unification, as McBride (1998) and Goguen, McBride and McKinna (2006) do: a variable on either side is decided, and equal
constructors have equal arguments. The last is only so if the data type `is_free`, without paths between constructors: in a
quotient, it would prove `0 ≡ 1`. `apart` gives the `difference`s that are left when equal constructors are gone. If one of them
is a clash of two constructors, the case isn't `possible`, and `covers` never asks for it. That is settled when the pattern is
read, so it only knows of patterns to its left, which `covers` has split by then.

A case can also be impossible for what is around it: `can_make` asks if a constructor with this value, and anything for the
arguments after it, can still have the type expected, and `allowed` asks the same of the pattern around that. Anything is
`typical`: a variable, or if a type has only one constructor, that, as what a pair is can depend on what is in it.

What a type says about a constructor's argument is `forced`, and decided right after that argument is read, since the types of
those after it can depend on it. `solved` has what was decided so far, as later decisions change it, and `variable_now` the type of a
variable after them.

`patterns` reads patterns for the arguments of something of type `a`, which is code, as later patterns can decide what its
variables are. `left` is the type of what is left. The last pattern can be for a constructor to respect, and then `respect f` is
what type that has, for a function `f` of the last argument. `pattern` reads one, as a `read_pattern`, and `constructed` reads that of
a constructor, whose facts are `c`.

**Data types.** `heading` reads what comes before the constructors. `data_that_holds f` is `data`, where a type in `U n` can hold what
is in `U (f n)`: `U/ν/` needs that once. `view_of d` names a function that makes `["made", ...]` of a value of `d`, which here it is already. `unroll t` gives
the end of a type and variables for its arguments. `split_line` reads `A = a` as two lines, and
`in_head` gives the names before the colon.

## How it works: kept.hypha

`./again file` runs a file as hypha does, with a [memo](../../hypha/memo.hypha) of what came of each `def` and `bridge` in `_kept/file`. The
question is the key of the line, the answer its type and code, elaborated, and what it read are the bridges that `bridge_of` found.
The next time, a line with the same key is taken from there, and only the others are checked. Nothing is kept or looked up otherwise,
and `./check` always checks everything. So `_kept` is trusted as much as the checker, and can be deleted at any time.

The key of a line is a digest of its text without the numbers of lines, the operators of its file, what the file was given, the
checker, and the key of the line that defines each name in it. So a change redoes the lines below that use it, however indirectly, and
comments and moved lines nothing. The checker is `version` and the stamps of the files that `keywords` read, in `spoken`. A line with a
name that has no key, as one from hypha, isn't kept, nor is the second of two equal lines. `data`, `given` and `use` are always done again, as
what they do is more than a value; they take little time.

`on_line` says which line is being done, so that what it defines gets a key: the line's, and its own name. A bridge has one made of
the key of what it is of, as `bridge f` can come of another line. In what is kept, names are written as `(%kept key)`, and `unpacked` makes new numbers for the others, as `fresh`
counts from the start in each run. `readable` keeps only what reads back as it was.

If a run ends in an error, what was kept of the lines after it stays. Else what the run didn't use is dropped.

Rust's compiler keeps the answers to its queries so (Matsakis, from 2016), and Lean those of whole files. Unison (Chiusano and Bjarnason,
from 2013) names definitions by such keys, and never checks one twice.

## How it works: gaps.hypha

What is left out is a `gap`: a new variable at `home`, the scope it stands in. `meets s t a b` makes two values of a type the same by
filling gaps. It walks through their normal code: `?u x y` for different variables `x` and `y` can only be `λ x y → ...`, as in Miller
(1991), and equal constructors, types and variables have equal arguments. Nothing follows if a gap is given something else, or from a function
by cases; then it is a `debt`, which is looked at again when more is known (`pay`). All of it has to be paid in the end, by types that are really
equal, so what `meets` does on the way isn't trusted. It is trusted that these have been compared, and that what fills a gap fits in its universe
(`is_small`), which is asked again when a part of it is filled later (`refresh`).

A type may repeat what was found for `{}` a hundred times. So a function that was found and has no gaps left gets a name (`with_a_name`), and
`meet_with` first compares code where it is only that: `[%constant f]`. Two of these are equal if they are the same `f`. If that doesn't settle
it, both are compared written out, so names can save work but not change what is equal. Kovács' smalltt also compares names before it
unfolds them. Names are for one definition, and are forgotten when a case decides a variable (`forget_folds`).

Filling one can show that something else is a function. So the type of a gap that has it in it is made again (`renewed`), a call looks at its type
again if its argument filled something, and gives on what `as_functions` makes of a value whose own type was a gap. That isn't enough if the
type wanted has a gap there too: then the checker stops with "not a combiner", and what is missing has to be given, as `{A = ...}`.

A gap under a `λ` that isn't filled there becomes one outside, applied to what the `λ` takes (`raise`, Miller 1992), and `brings_out` moves one
further out if what fills another one needs it there. Elsewhere, `gapless s start e` wants every gap since `start` filled, and puts
what was found into the code. `Π.hypha` programs without gaps never get here: `noted "count"` stays the same.

## How it works: closures.hypha

In `values.hypha` a function is a function of hypha. Here all values are data: a function is an environment and a body (Landin 1964), as one gets from
the other by defunctionalization (Reynolds 1972). A variable is a level, the number of binders around its own (de Bruijn 1972), in terms and in values.
`shown` writes terms as Marvin Borner's language bruijn does, but with levels: `[[0]]` is `λ x y → x`, and `[[[0 2 (1 2)]]]` is S.

`run` evaluates, `normal` gives the normal term. A level in a value is the same one in a term, so nothing is counted there. But without a binder, as in
`f` for `λ x → f x`, the binders further in move (`lowered`), and so a closed term looks different at another depth. With indices in terms, as in
Coquand (1996), it is the other way round. Compared on the proof in `U/⌢/fibrant/`, both are about as fast, and levels share a little more: most parts
mention what is given at the start, whose levels stay the same.

`rel t` is `t` run once more, with two values and a bridge between them for each variable (`run_rel`). `values.hypha` has to write a value as code for
that and translate it, as Bernardy, Jansson and Paterson (2010) do for terms. A bridge between bridges
is the same once more, on a term that says what goes across (`across_once`). Only `rel x` for an `x` with two ends is a `["square", ...]`, which can
be compared but not looked into. Types other than `Π`, `U` and plain data are missing. It has no types, so functions are compared as `λ`s and nothing
else has an η rule.

What was left out is a name that gets a value later, in `found`. `now` looks that up when somebody wants to know what a value is, as Kovács does in
elaboration-zoo, so nothing has to be written out and read again when something is found. `unify` makes two values the same, by Miller's patterns (1991)
as in `gaps.hypha`. What it can't say yet is owed until `settle`. On the problems from eight definitions in `U/⌢/fibrant/` it finds the same as
`gaps.hypha`. Whether that fits in its universe is for `core` in `elaborate.hypha` to say.

`same` compares two values without finding anything.

## How it works: elaborate.hypha

A checker for `Π`, `U`, data, records, `given`, `{}` and `rel`, on `closures.hypha` alone, to see how long the proof in `U/⌢/fibrant/` takes there.
It has two parts, as Coq does. `infer` and `check` find what was left out. `core` is about 60 lines, finds nothing, and checks terms and what was found for
each gap again, so mistakes in the first part are caught. Matching finds what the variables of patterns are by unifying (Goguen, McBride and McKinna
2006), and `covered` splits variables until there is a case for each (Coquand 1992).

[`U/⌢/small.hypha`](../⌢/small.hypha) runs it on the proof. Compiled, with `U/Π/closures U/Π/elaborate` after `U/⌢/bridge` in `build`, that takes 8 seconds
where `rules.hypha` takes 42. Nothing here is in `build`, so it runs interpreted, in 100. All 168 types of the proof have the same normal form as in
`rules.hypha`.

What it trusts beyond `core`: that `rel a` goes from `a` to `a`, by the rule of Bernardy, Coquand and Moulin (2015), where `rules.hypha` checks a
translated term; the clauses it makes for the bridge of a function by cases; taking out givens that a definition doesn't use; that all cases are
there, and that calls end. Constructors have no parameters in terms and values.

**Other theories** are in files called `small.hypha`. They add names, with what these take and what they compute (`add_type`, `add_computing`),
terms that only they have (`typings_of`, `runs`), notation that says what was left out (`add_notation`), and what a line can start with
(`add_command`). [`more.hypha`](more.hypha) has `⊤`, where all things are the same. What has such a type is wrapped as `proof`, and its value is always
the same one, as in Agda's `Prop` (Gilbert, Cockx, Sozeau and Tabareau 2019).

| theory | today's tests that agree | how |
|---|---|---|
| `Π` | 40 of 40 | |
| [`÷`](../÷/small.hypha) | 4 of 4 | irrelevant, as `⊤` |
| [`≡`](../≡/small.hypha) | 86 of 88 | irrelevant, with constructors for paths |
| [`μ`](../μ/small.hypha) | 18 of 19 | `data` writes surface terms, which are then checked |
| [`ν`](../ν/small.hypha) | 52 of 54 | not written with `ν`, but as new ways to make a type |
| [`□`](../□/small.hypha) | 72 of 72 | code is a tree of constructors |
| [`⇓`](../⇓/small.hypha) | 23 of 23, with all theories | terms as functions of hypha, and `repr` |
| [`⇝`](../Γ/small.hypha) | 53 of 53 | a function of a context, code and an environment, and what makes these at a call |

[`agree.hypha`](agree.hypha) runs today's tests and compares whether they are taken or refused. `prints` compares the values and types
that are printed, by [`say.hypha`](say.hypha): a variable is called by how many are around it, `x0`, and a constructor gets the parameters
that it doesn't hold from its type. Errors say things with the names that variables were given, and `x0` for those without one. `A†` is
an `A` that can't be meant by its name anymore, as a later one is in front of it, as in Lean 4 (de Moura and Ullrich 2021). `_` isn't found
yet. If two types read the same, names have their numbers, as `T%74`. What had to wait is said as it was asked for. Of the five that don't agree, one is
a `codef` that goes on with other parameters, which only the small one can do. The others have a constructor or
observation with its type's parameters written, or with nothing to find them by. [`U/refused/`](../refused) compares both on programs at random.

What is missing: bridges for all of these but `Π`, data and codata, and `ν` for rows.

## How it works: cases.hypha

**Coverage.** `covers` splits on the first column until nothing is left to tell apart. The siblings in a pattern are all
constructors of the type, an alternative each.

**Termination** is by the size-change principle (Lee, Jones and Ben-Amram 2001). A call is a table: how does its argument `j`
compare with parameter `i`? 2 is smaller, 1 the same, 0 unknown. What a function gives is smaller than what the function is in,
so with `| (grow f) = ...`, `f 0` is smaller than `grow f` (Coquand 1992). If a function ran forever, some combination of calls
would repeat forever; so each combination that repeats must make some argument smaller every time. `calls f c` has the arguments
of every call of `f` in the code `c`, and `call_sizes f trees c` their tables, where `trees` are each pattern's.

## How it works: print.hypha

If what a call starts with is a former that says how it is `seen`, its text is that of `seen c`: names in [`U/μ/`](../μ) are shown so.

`tree` is code as a tree of [`菌連/phrases.hypha`](../../菌連/phrases.hypha), and `between` its text. `printed` writes that function, from the grammar that
says what fruiting reads. So there are only the parentheses that are needed to read it again, with the operators of the file that is checked: hence the scope
`s`. `typed_name x a` is `(x : a)`, and `numeral c n` is `n` plus the value of `c`, or 0 if it has none.
