# 菌連

Relations: unification, and a search that is fair, in the line of miniKanren (Friedman, Byrd and Kiselyov 2005). Then names and
binders, calls, typing rules that check, infer and find, and proof search for the theories.

| File | |
|---|---|
| [`菌連.hypha`](菌連.hypha) | use this one to write relations |
| [`α菌連.hypha`](α菌連.hypha) | use this one for relations between terms with names |
| [`calling.hypha`](calling.hypha) | use this one if the terms have calls too |
| [`rules.hypha`](rules.hypha) | typing rules as relations |
| [`regular.hypha`](regular.hypha) | texts that a regex of [`serpula/`](../serpula) matches, as a relation |
| [`tabled.hypha`](tabled.hypha) | relations over a text as automata, for [`serpula/`](../serpula) |
| [`phrases.hypha`](phrases.hypha) | what fruiting reads as which tree, as a relation, with a printer and fruiting's own parser made from it |
| [`find.hypha`](find.hypha) | `find`, a keyword for `U/Π/` and the theories on it |
| [`search.hypha`](search.hypha), [`waiting.hypha`](waiting.hypha), [`names.hypha`](names.hypha), [`calls.hypha`](calls.hypha) | how it works, each on top of those before |
| [`notation.hypha`](notation.hypha), [`naming.hypha`](naming.hypha) | the keywords `fresh`, `either` and `new` |
| [`demo.hypha`](demo.hypha), [`α-demo.hypha`](α-demo.hypha), [`rules-demo.hypha`](rules-demo.hypha), [`proofs.hypha`](proofs.hypha) | examples |
| [`vectors.hypha`](vectors.hypha) | numbers and vectors, as names with types, for the rules to be about |
| [`litmus.hypha`](litmus.hypha) | examples that must hold |
| [`litmus-α.hypha`](litmus-α.hypha) | those of names |
| [`litmus-calling.hypha`](litmus-calling.hypha) | of calls |
| [`litmus-rules.hypha`](litmus-rules.hypha) | of typing rules |
| [`litmus-regular.hypha`](litmus-regular.hypha) | of regexes |
| [`litmus-tabled.hypha`](litmus-tabled.hypha) | of such an automaton |
| [`litmus-phrases.hypha`](litmus-phrases.hypha) | of printing, against fruiting itself |
| [`litmus-find.hypha`](litmus-find.hypha) | and of `find` |

    node spore/spore.mjs gen/hypha.vau 菌連/demo.hypha

| | |
|---|---|
| `a ≐ b` | the two are equal |
| `fresh x y: goals` | all of the goals, one a line, for some `x` and `y` |
| `either`, and goals after bars | any of them |
| `new x y: goals` | all of the goals, for new names `x` and `y` |
| `x ↦ b` | `b` with a name `x` bound in it, which is the same for any `x` |
| `a # t` | the name `a` isn't in `t` |
| `f · a` | a call |
| `solve n f` | the first `n` answers for the unknown of `f` |
| `solve_calls n f` | the same, for terms with calls |

An answer that holds only if something else does is `[answer, "if", ...]`.

## Examples

**[`demo.hypha`](demo.hypha).** `appended` runs in both directions. `shows t q` finds instances: `q` is how to show a `t`. `proves`
is proof search: normal terms `t` of a type, at most `d` rules deep, or it would look forever for what isn't there. Variables are
numbered from the outside, and `ctx` has `[variable, type]`.

**[`α-demo.hypha`](α-demo.hypha).** The first lines are terms that are the same up to names, and some that are not. An unknown can
be solved under a binder. `typed` is typing rules for terms with names: they check, infer, and find terms.

**[`rules-demo.hypha`](rules-demo.hypha).** The same three rules check a term, say its type, and find one. What β would throw away
is checked too, and no universe is in itself.

**[`proofs.hypha`](proofs.hypha).** `find a b` is a term of the type that is expected there, made from `a`, `b` and the variables
around it. In `two`, what a type depends on follows from it, as for implicit arguments. `right_zero` is a proof by recursion,
where `cong` needs an unknown function, and `and_again` is one by induction as a lemma, `ind`: what to prove for every `n` is found
by unification.

## How it works: search.hypha

A goal takes a state to a stream of them: `[]`, a state and more, or a function that goes on when called. A state is a scope, where
each unknown that has a value is a name for it. In `or_else`, a stream that waits gives way to the other.

A term is an unknown, data, or `[F, ...]` for a former `F`, which is a symbol. There are none here: files on top of this one add
them, and say what they mean, with `former` from [`⊢/`](../⊢). The questions here are:

| | |
|---|---|
| `walk s t` | `t`, as far as it takes to see what it is; usually it is that |
| `solve a b s` | `a ≐ b`, if `a` is of a form that could still be anything. This goes before `meet` |
| `meet a b s` | `a ≐ b`, for any `b` that is known |
| `occurs s x t` | is `x` in `t`? This can be `"maybe"`, if `x` could still disappear. Usually it is in the parts |
| `filled in t` | `t` for printing, given `in` for its parts |

and about unknowns, as `"unknown"`, for files that keep more in a state:

| | |
|---|---|
| `known x s` | what to do once `x` is known in `s` |
| `cycle x t s` | `x ≐ t`, if `x` may be in `t` |
| `conditions in s` | what has to hold for an answer, for printing |

`all_unknown` is a table of the unknowns, since looking at names takes long. In an answer, `label` writes `x0` for `x%12`, and `_0`
for an unknown. Without a count in `labels`, names stay as they are.

## How it works: waiting.hypha

Goals can wait until one of the unknowns they are `on` is known. They are part of the state; `shown` is what to print for one, if
it still waits in an answer. `is_unsolved s` asks whether an equation still waits. `surely f s` is what `f`, which has one answer
at most, says already: ⊤ or ⊥, or `"maybe"` if it would have to wait.

## How it works: regular.hypha

`matches text` is a relation, true of the lists of characters that the regex matches. It is a walk over serpula's table: a row is a goal, and each way out of it
is one of its answers. So the same automaton checks a text, fills a hole in one, lists what it matches, the shortest first, and says what two regexes both match. A
character that isn't known waits, with `within from below c`, and is in the answer if nothing else says what it is.

This tries one path after another, so it can take exponential time where serpula is linear: that needs the states of all paths at once, which here would be
tabling (Tamaki and Sato 1986). And there is no end if fewer texts match than are asked for.

## How it works: tabled.hypha

A relation over a text can be an automaton. `reads from below xs then_do` takes one letter off `xs`, and `later rel key said xs` waits for the rest, which has to be in `rel key`.
`done from below said xs` needs no more, if the next letter is in that range. `ways_out rel key` runs `rel key` on a text nobody knows, and all that it can do is
`[[from, below, key after it or ⊥ | said]]`.

`tabled rel cut end keys` does that for each key that is met from `keys` on, once. This is tabling (Tamaki and Sato 1986), and ends when there are finitely many. It gives
`[the ways of each row, the rows of keys]`, with rows in place of keys, and `end` where there is none. Keys with the same ways share a row, and
`cut` can leave out ways first.

- `in_order` takes the answers of one goal before those of the next. `either` takes turns, which loses what is preferred. It takes all of them, so there have to be finitely many.
- A key is data, as functions can't be compared.
- `later` makes the goal only when there is more text, as a grammar can go on for ever.

[`serpula/states.hypha`](../serpula/states.hypha) is a relation like that for regexes and protocols.

## How it works: phrases.hypha

`phrase holds last next tree terms` says that `terms`, between the operators `last` and `next`, are read as `tree`. It is one grammar for both directions, as in
Rendel and Ostermann's invertible syntax (2010): from a tree it finds terms, those without needless parentheses first, and from terms the tree. A tree is one of

    ["word", w]   ["call", f, x]   ["infix", o, a, b]   ["λ", x, b]   ["binder", x, a]

and a term is a word or `["parens", terms]`. An operator needs no parentheses if `last` lets it in and it lets nothing go to `next`. Its operands are then
between `last` and it, and it and `next`, so an operator at the edge of an operand is asked about too. That is right for any operators, also where two have no
precedence between them, which a number for each could not say (precedence as a graph is Danielsson and Norell's, 2011). A call is an operator too, `[]`, as there is nothing between its two terms.
`holds` is what knows the operators, as `allows s` in [`fruiting/`](../fruiting) does. Fruiting takes a `λ` in more places than this does.

`printed self holds last next t` is code: what `phrase` does for a tree `t` that is known. `read` is run once while rewriting, with nothing known, so each
answer is a case. What waits in it is what the case does: `asked` is a test, `phrase` a call of `self`, and `joined` puts texts together. So no solver is left
in the program, which goes over the tree once. `found_in` gives where the unknowns of a case are in `t`, and what has to be equal.

`grown grow self holds made last f terms stopped` is the other way, and is how [`fruiting/`](../fruiting) parses. The tree `f` is there, and terms are left. A
case starts with a phrase after the same `last`, so `f` can be that one: taking it as read is how left recursion is removed (Rosenkrantz and Lewis 1970). What
comes between is dropped from the terms, `self` reads the phrase after it, and `grow` goes on with the tree that is `made`. If no case fits, the result is
`stopped`. The case is chosen by the next term alone. What `next` allows isn't asked, as `self` only comes back where it stops. What a tree starts with isn't
from the grammar: in fruiting that is `term`, where keywords come in.

[`litmus-phrases.hypha`](litmus-phrases.hypha) has fruiting read what is printed for random trees, and also with each pair of parentheses left out.

## How it works: names.hypha

`x ↦ b` is what hypha rewrites `λ x → b` to, so its code is a term. There are more questions about forms, for what is here:

| | |
|---|---|
| `apart x t s` | `x` isn't in `t`. Usually it isn't in the parts |
| `push a t` | the action `a`, done to `t`. Usually it is done to the parts |

**Actions.** An action puts `into` for the name `from` or, if it `swaps`, also `from` for `into`; `with x v b` is b[v/x]. `walk`
pushes it inwards one step at a time, so it can wait for an unknown: that is `%later`. It is `%under` if it waits at an `x ↦ b`,
since `into` could have an `x`. Then `b` gets another name for `x` when someone looks at it, with `open_at t y`, which is what is
under `t`, for a new name `y`. `private` makes a name that is never in anything unknown. `is_open w` is for what `walk` gives:
nothing is known of it yet.

**Functions.** Where one side of `≐` is plain, only the other needs another name. Otherwise `under_new` makes one for both, which
what is unknown can't have.

**Unification of what isn't known.** An action on an unknown can be undone if it is a swap, or puts a name that isn't in the
unknown for another. The latter is a swap then: so these equations have one best answer, as Miller (1991) found for unknown
functions of variables.

| | |
|---|---|
| `waits_for s w` | the unknowns that would tell more about `w` |
| `cycle x b s` | `x ≐ b`, where `x` can only go away from `b`, or be the same with other names |
| `names_in w` | the names that the actions on an unknown are about |

## How it works: calls.hypha

With this file, `≐` is up to β and η. An unknown function becomes `y ↦ b`, for a `b` that isn't known, so what it is called with is
just one more action that waits. `function_of` is the first in `f · a · b`.

**What's left waiting**, after Huet (1975): an equation b[v/x] ≐ t, where b isn't known, can have many answers, or infinitely many.
b is x, or calls it, or starts as t does. Two unknown sides are left as they are, since those have an answer if types are simple.

`guessed` tries these. `sides` is `[the unknown side, the other]`, if only one is. In `guess_for`, `names` are what b could be, to
become something else. `outline s t f` is `t`, with unknowns for its parts. For a call that is all but the function, which is as in
`t`, or one of the names put away with as many arguments, if it's known what is put for it, or there would be no end to it.

## How it works: rules.hypha

The rules are written as in `UΠ`, but a premise is a goal, so the same ones check a term, say what type it has, and find a term for
a type:

| | |
|---|---|
| `checks names x t` | `x : t`, if `t` is a type |
| `infers names x` | the type of `x` |
| `finds n names t` | a term of type `t`, with no more than `n` rules inside each other |

`names` has what can be used, as `[name, type]` each; `are_types` checks them, where each can use those before it. A function is
`x ↦ b`, a call `f · a`, and a type `["U", n]`, `["Π", A, x ↦ B]` or what the names make. An answer with `"if"` only holds if the
rest does.

Types compute, but a term is typed as it is written: in `(x ↦ 0) · a`, the `a` has to have a type too. So `seen` looks at a term,
doing what `walk` does but for calls, and `walk` at a type. And what was found is checked again, with nothing left to find.

**Goals in direct style.** `shift` gives what follows to each answer (Danvy and Filinski 1990).

**What premises mean.** `x ⇐ A` waits for the conclusion if `x` isn't known, as that says more about it. What waits is in the state,
so every branch has its own. `typed` gives only the type. `fit u t` is for what is in `u`, where a `t` is expected.

**Which rule.** `once_known w c x t` checks `x` once `w`, what is missing of it, is known. In `by_abstraction`, `is_new` means that
nothing says yet that `A` is a type, so it is checked too.

## How it works: levels.hypha

Universes grow: what is in `U 0` is also in `U 1`. So a level that nobody wrote is only known to be at least something, and
`at_most m d n` says that m + d ≤ n. It waits until both are known. `settled` then gives each the least number that will do, once nothing else
is left to say what it is.

A level that has to be above itself has no such number. A goal that waits can't see that, as it only knows two of them. So `raised` goes round all of them
at once, as in Bellman's shortest paths (1958): without a loop, that is over after as many rounds as there are unknowns. If not, some `at_most` is still
wrong, and refuses. That universes can be left out like this is Huet's idea (1987), and Harper and Pollack's (1991).

Where a type isn't known at all yet, `fit` takes it to be the same, and not a larger one. So a term can be refused that would be fine with its types written.

## How it works: find.hypha

`find a b ...` stands for something of the type that is expected there. `proves` is a relation between terms and types, which are
`UΠ`'s code as `term_of` reads it. So it is the usual rules for normal terms, except that arguments are unknown until the type of
the result says what they are, or else until something of their type is found. Nothing needs to trust it: `checked` only accepts
what the rules in `UΠ`, and those of other formers, give a type again.

**Between terms and code.** In code, data starts with `%list`, and other pairs are calls. `code_of now t` is code for `t` as far as it
is known. `computed` is a type's normal form, if all of it is known, as it can have calls that only `UΠ` can work out. It is
checked first, since running what has no type can go wrong.

The names in `ctx` have to be in `s` for types that mention them to run. One whose type isn't known yet is left out by `caught_up`,
and tried again for the next thing to prove. The others are given to `UΠ` once, and from then on their types are normal too.

**Checking what was found.** `checked s t c` is `c : t`, or ⊥. Every type is given by a rule or, for a name, by its definition;
what is here only finds which rule. Rules complain about what is wrong, and a search must go on, so it is also found out here
first. What a type is made from is found in the same order as `formed` checks it. A `λ` needs to be told its type, and the former
says what types arguments have.

**The keyword.** `deepest` is how many calls can be inside each other, and `patience` how many steps are taken, as there can be
infinitely many functions to try. `after a b` is `b` once `a` is over, as what takes fewer steps is better.
