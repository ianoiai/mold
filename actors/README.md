# actors

Actors in hypha: mailboxes, links, and deaths that others hear of.

| File | |
|---|---|
| [`actors.hypha`](actors.hypha) | actors, and blocks of them |
| [`counting.hypha`](counting.hypha) | the keyword `counted`, so that an actor that never stops lets others go on |
| [`demo.hypha`](demo.hypha) | actors that die and are started again |

    node digamma/digamma.mjs gen/hypha.vau actors/demo.hypha

## Actors

`actors/actors.hypha` has actors (Hewitt, Bishop and Steiger 1973) with Erlang's faults (Armstrong 2003), and nothing for them in
ϝ or the host:

    let a = spawn (\_ -> ...)        // linked to the one that starts it
    send a [1, 2]
    receive (\m -> m.head == 1)     // waits for the first message like that. The others stay, in order

One that fails dies, and so do those linked to it, unless they called `trap 0`: they get `["died", who, why]` as a message.
Ending is a death too, `"done"`, that harms nobody. `link a`, `kill a why`, `yield 0` and `self 0` are the others. In an actor, use
`try` and not `attempt` around code that does any of this: an `attempt` is a `reset`, which these can't get past.

`begin f` is a block with one actor, and `turn b events n` is that block after some events, `[actor, message]` each, and at most
n turns, with what was sent to devices. A device is what has a name and is not an actor, such as `"screen"`: whoever runs the block
does what it says, so a page or a terminal only has to call `turn`. A block is a value, so an old one can be gone on
with, as long as actors don't `put` anything into environments.

An actor has its turn until it waits. For loops that may never end, `keywords "actors/counting.hypha"` and a line `counted` make
the functions after it count their calls: after 1000 the next actor goes on. Code from elsewhere doesn't count, nor
do compiled primitives, and a mailbox can grow until memory runs out, which nothing catches.

## Without the actors

An actor can also say what comes next itself, as Agha's behaviours do (1986): `then (receiving p) k` waits, and goes on with `k m`.
`receive p` is that with whatever comes after it as `k`, and so it is for the others:

| | |
|---|---|
| `receive p`, `send to m`, `spawn f` | `receiving p`, `sending to m`, `starting go` |
| `link to`, `kill to why`, `trap 0` | `linking to`, `killing to why`, `trapping` |
| `yield 0`, `self 0` | `yielding`, `asking` |
| `begin f` | `start go` |

`go 0` and `k m` give a `then ...`, or `ends why`. Written like that, actors can be evaluated beforehand, by
[`phagy`](../phagy), and these

    def adder total = then (receiving any_mail) \m -> then (sending "screen" (total + m)) \_ -> adder (total + m)
    def serve b events = if empty events | [] | step_of (uncounted_turn b [[first_one, events.head]] 20) events.tail
    def step_of r events = cons (second r) (serve r.head events)
    phagy (\events -> serve (start (\_ -> adder 0)) events)

leave two loops, with no block, mailbox or actor in them: one for while the adder lives, whose only argument besides the events is
`total`, and one for when a brick has killed it. It took about a seventeenth of the time for each message, both compiled. Two actors
that send to each other become one loop, and a supervisor and those it starts become a loop for each way things can be. For
that, there must be a limit to those ways: an actor that is started again gets a new name, so a supervisor that never gives up
has no end of them, and `phagy` doesn't end either. Nor does it for `receive p` itself, as nothing can be known about what
`shift` gives.

`uncounted_turn` is `turn` for when nothing in the block is `counted`.

## Example

In [`demo.hypha`](demo.hypha), an `adder` adds up what it gets, and dies of what isn't a number. `endless` never stops, and stops
nobody. Those who live in a `flat` are linked to who let them in, so if one dies, all do. A `caretaker` lets others in after that,
but not for ever: it is a supervisor (Armstrong 2003).

| | |
|---|---|
| `monday` | 1 and 2 arrive, and the screen gets 1 and 3 |
| `tuesday` | a brick arrives, and the adder dies of that |
| `wednesday` | 5 arrives, and the screen gets 5: the adder was started again |
| after that | the second brick makes the caretaker give up |
| after `monday` | a block is a value: 4 goes on from there, so the screen gets 7 |

## How it works: actors.hypha

**A tree, by paths.** An actor's name is a path in a tree: a number in binary, the lowest digit first.

**A block of actors** is a value. The records say what is in it and in an actor.

**What an actor can do.** `then f k` is for all of it: `f k me b` is the block after that, where the rest of the actor is `k`. `ask f`
is `then f` with the rest of the actor as it is running. `to_the_end f` is an actor that asks, as one that says what comes next. `try` is
`attempt`, for a `go` that does any of these. In `waiting me p k xs before b`, `xs` is what is still to look at, and `before` what `p`
didn't want, the last one first. A `p` that fails, or takes too long, doesn't fit, like a guard in Erlang that fails.

**Running.** `run b n` is for `n` turns, as some actors never stop. `turn b events n` is all that whoever runs this needs: the block
after some events, each `[actor, message]`, and what it sent to devices.

**Endless loops.** `counted` has the functions written after it call `step`, which counts down `steps`, and yields at 0, whoever's
turn it is. A `p` that is stopped like that gets another thousand, and then doesn't fit.
