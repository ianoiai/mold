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

**What an actor can do.** `ask f` is for all of it: `f k me b` is the block after that, where the rest of the actor is `k`. `try` is
`attempt`, for a `go` that does any of these. In `waiting me p k xs before b`, `xs` is what is still to look at, and `before` what `p`
didn't want, the last one first. A `p` that fails, or takes too long, doesn't fit, like a guard in Erlang that fails.

**Running.** `run b n` is for `n` turns, as some actors never stop. `turn b events n` is all that whoever runs this needs: the block
after some events, each `[actor, message]`, and what it sent to devices.

**Endless loops.** `counted` has the functions written after it call `step`, which counts down `steps`, and yields at 0.
