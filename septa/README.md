# septa

Actors in hypha: mailboxes, links, and deaths that others hear of.

Septa are the walls that divide a hypha into cells, with a pore in each. When a cell is wounded, a Woronin body plugs the pore, and
the others live on.

| File | |
|---|---|
| [`septa.hypha`](septa.hypha) | actors, and blocks of them |
| [`counting.hypha`](counting.hypha) | the keyword `counted`, so that an actor that never stops lets others go on |
| [`demo.hypha`](demo.hypha) | actors that die and are started again |
| [`litmus.hypha`](litmus.hypha) | examples that must hold |
| [`litmus-phagy.hypha`](litmus-phagy.hypha) | actors that `phagy` leaves only loops of |

    node spore/spore.mjs gen/hypha.vau septa/demo.hypha

## Actors

`septa/septa.hypha` has actors (Hewitt, Bishop and Steiger 1973) with Erlang's faults (Armstrong 2003), and nothing for them in
ϝ or the host:

    let a = spawn (λ _ → ...)        // linked to the one that starts it
    send a [1, 2]
    receive (λ m → m.head == 1)     // waits for the first message like that. The others stay, in order

One that fails dies, and so do those linked to it, unless they called `trap 0`: they get `["died", who, why]` as a message. Ending
is a death too, `"done"`, that harms nobody. After a death, `respawn who f` starts `f` under the name of the dead, so everyone who
knew it reaches the new one (Akka does this too). It does nothing if `who` is alive. `link a`, `kill a why`, `yield 0` and `self 0`
are the others. In an actor, use `try` and not `attempt` around code that does any of this: an `attempt` is a `reset`, which these
can't get past.

`begin f` is a block with one actor, and `turn b events n` is that block after some events, `[actor, message]` each, and at most
n turns, with what was sent to devices. A device is what has a name and is not an actor, such as `"screen"`: whoever runs the block
does what it says, so a page or a terminal only has to call `turn`. A block is a value, so an old one can be gone on
with, as long as actors don't `put` anything into environments.

An actor has its turn until it waits. For loops that may never end, `keywords "septa/counting.hypha"` and a line `counted` make
the functions after it count their calls: after 1000 the next actor goes on. Code from elsewhere doesn't count, nor
do compiled primitives.

An actor with more than 1000 messages that it hasn't received dies of `"too much mail"`, like a process in Erlang that has a
`max_heap_size`. There, a mailbox has no limit unless that is set.

## Without the actors

Actors can be evaluated beforehand, by [`phagy`](../phagy), and these

    def adder total:
      def m = receive any_mail
      send "screen" (total + m)
      adder (total + m)
    def serve b events = if empty events | [] | step_of (uncounted_turn b [[first_one, events.head]] 20) events.tail
    def step_of r events = cons (second r) (serve r.head events)
    def started = (uncounted_turn (begin λ _ → adder 0) [] 20).head
    phagy (λ events → serve started events)

leave two loops, with no block, mailbox or actor in them: one for while the adder lives, whose only argument besides the events is
`total`, and one for when a brick has killed it. A message takes 0.3 µs instead of 5.4, both compiled. Two actors
that send to each other become one loop, and a supervisor and those it starts become a loop for each way things can be: actors as
behaviours (Agha 1986). For that, there must be a limit to those ways. There is none, and `phagy` doesn't end, if

- a supervisor never gives up and uses `spawn` for that, as an actor gets a new name then. `respawn` is fine,
- a mailbox only grows, because of messages that nobody wants or turns that are too few: up to 1000 there is a way for each number of
  messages, and what is left is some five times larger for each. An actor that receives all, and drops what it doesn't want, is fine,
- it is `counted`, as nothing is known about the count.

Actors are `started` first, as `phagy` gives up what it knows about a block that has become over three times as large.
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

## How it works: septa.hypha

**A tree, by paths.** An actor's name is a path in a tree.

**A block of actors** is a value. The records say what is in it and in an actor.

**Names.** An actor's name is that of who started it, and then its number there, in binary with the lowest digit first. It is
`spelled`, so that one can tell where it ends (Elias 1975): each digit comes after a `⊤`, and then there is a `⊥`. `children`
is the last number. An actor that is started again counts from the start, so its children get their names again too, but not
those that are still taken.

**Mail.** `room` is how many more messages an actor can get without receiving any. It is a number, as measuring the mail each time
takes too long. An actor can also die in the middle of its turn, by what it sends itself, so `slice` looks if it is still there.

**What an actor can do.** `ask f` is for all of it: `f k me b` is the block after that, where the rest of the actor is `k`, and
`k x me b` the block after the rest, if `x` is the answer. So what is still to do, for an actor or an answer, always is a function from
`me b` to a block, and each `f` makes one from others: an algebra (Plotkin and Power 2003) on what Claessen's monad for concurrency
(1999) calls actions. What an actor's code gives is `[f, k]`, as syntax, and `slice` folds it: only there is `k` made such a function,
which catches faults and does nothing if the actor is dead. `try` is `attempt`, for a `go` that does any of these. It isn't in the algebra,
as it changes what comes after an answer: it takes `[f, k]` apart, as a handler does (Plotkin and Pretnar 2009). In `waiting me p k xs before b`, `xs` is what is still to look at, and `before` what `p`
didn't want, the last one first. A `p` that fails, or takes too long, doesn't fit, like a guard in Erlang that fails.

**Running.** `run b n` is for `n` turns, as some actors never stop. `turn b events n` is all that whoever runs this needs: the block
after some events, each `[actor, message]`, and what it sent to devices.

**Endless loops.** `counted` has the functions written after it call `step`, which counts down `steps`, and yields at 0, whoever's
turn it is. A `p` that is stopped like that gets another thousand, and then doesn't fit.
