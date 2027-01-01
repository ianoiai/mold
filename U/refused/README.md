# U/refused

What today's checker, [`U/Π/rules.hypha`](../Π), and [the small one](../Π/README.md#how-it-works-elaboratehypha) must refuse, and what they must
not. A checker that refuses too much is soon noticed. One that takes too much isn't, so most of this is about that.

| File | |
|---|---|
| [`paradoxes.hypha`](paradoxes.hypha) | programs that prove everything or never end, and harmless ones next to them |
| [`both.hypha`](both.hypha) | runs lines through both checkers |
| [`programs.hypha`](programs.hypha) | right programs at random, with their values |
| [`broken.hypha`](broken.hypha) | changes one thing in a program |
| [`fib-proof.hypha`](fib-proof.hypha) | changes one thing in each line of the proof in [`⌢/fibrant/`](../⌢/fibrant) |
| [`litmus.hypha`](litmus.hypha) | all the paradoxes, and a few programs of each kind |

**Paradoxes.** From Curry (1942), Girard (1972), Coquand and Paulin (1990), Hurkens (1995) and others, by what they go through:
universes, data with a function from itself, recursion and codata that never give anything, paths, what is irrelevant, code, bridges, and names that
are given twice. Next to a program that must be refused is often one that is only a little different and must be taken, so that
the first is refused for its reason.

**Programs at random** are written from their types, as Pałka, Claessen, Russo and Hughes (2011) did to test GHC: functions by cases that call
themselves, lists, vectors, and if asked for also streams and machines, code and paths (`"code"`), or the bridge of each function (`"bridge"`). `tried_program` takes today's value, and has the small checker prove that it is
the value there too, by `this`, and that another one isn't.

**One thing broken.** As in mutation testing (DeMillo, Lipton and Sayward 1978), a word or a bracket is left out, put in the place of another,
or gets a `suc`. Mostly neither checker takes the result, and if only one does, it is read by hand. `programs_of` takes them from the tests of a theory.

    print (show (try_programs 2 100 7))              how many agree, and those that don't
    print (show (broken_programs 2 100 7))           taken by both, refused by both, and by one only
    print (show (seeing_codata (λ _ → try_programs 2 100 7)))    with codata
    print (show (with_mode "code" (λ _ → try_programs 2 100 7)))    with code and paths

What random programs didn't find, and looking did: the small checker once didn't look into `box`, a type could use its own bridge, and a `codef`
could leave out its lines if an index was codata too. All are in `paradoxes.hypha`. Both checkers also took
`U 9007199254740992` for its own type, which can't be written any more.
As levels aren't written, a paradox needs something that only takes types of the least universe: `given (small : U → ℕ)` has one level for a file. So for each thing that walks over terms, go through
all kinds of terms too, and for each check, ask what it does if it looks at the wrong thing.

**The long proof.** `proof_broken n seed` changes each line of it `n` times, for the small checker only: what is taken is then read, or given to
today's. It takes some minutes, or 10 s a round if the small checker is in `build`. So it isn't in `litmus.hypha`.

The last number is where the random numbers start. Both checkers can still be wrong in the same way: they were written by the same hands.
