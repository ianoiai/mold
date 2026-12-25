# hartig/http2

HTTP/2 (RFC 9113, 2022) with HPACK (RFC 7541, 2015), for servers and clients, as programs for [`wasm/wasm.hypha`](../../wasm/wasm.hypha).

| File | |
|---|---|
| [`streams.hypha`](streams.hypha) | what may happen in a stream, as a `protocol` |
| [`hpack.hypha`](hpack.hypha) | fields as bytes: Huffman's code, and the tables |
| [`messages.hypha`](messages.hypha) | which lists of fields are a request, a response or trailers |
| [`http2.hypha`](http2.hypha) | connections: frames, streams, windows and errors |
| [`server.hypha`](server.hypha) | a server that greets, counts and echoes |
| [`client.hypha`](client.hypha) | a client that gets paths, all at once |
| [`litmus.hypha`](litmus.hypha) | the states of RFC 9113, figure 2, as what may come next |

A program speaks on its input and output, so one process is one connection, and something else has to listen, as `inetd` does (4.3BSD, 1986).
With a fifo, two of them can talk to each other, which is how they are tested in [`litmus/commands.txt`](../../litmus/commands.txt):

    node spore/spore.mjs gen/hypha.vau --wasm hartig/http2/server.hypha > server.wasm
    node spore/spore.mjs gen/hypha.vau --wasm hartig/http2/client.hypha > client.wasm
    mkfifo wire
    SPORE=client.wasm node spore/spore.mjs localhost / < wire | SPORE=server.wasm node spore/spore.mjs > wire

## Use

`serve f` answers every request with `f s`, and `ask fs` makes a request with each of `fs`. Both get a stream, and are written as if
there were no others:

| | |
|---|---|
| `hear s` | what comes next: a list of fields, or text. `[]` after the end, and `false`, once, if the stream was broken off |
| `say_fields s fs last` | sends fields. `last` says if this is the end |
| `say_text s t last` | sends text, and waits until the other side has room for it |
| `field called content` | a field, with `f.called` and `f.content` |
| `content_of name fs` | the content of the first field of that name, or `false` |

    def answer s:
      hear s
      say_fields s [field ":status" "200"] false
      say_text s "hello\n" true
    def main _ = serve answer

What waits is a continuation, so a handler costs no thread. If it goes wrong, only its stream is reset. The other side may send more of a stream
only once `hear` has given what came before, so what isn't heard yet is never more than 64 KB for each stream.

## What isn't here

- TLS. This is `h2c` with prior knowledge, and browsers want `https`, so for them something in front has to do that.
- Server push, which a client here refuses, as it may, and a server never does. Priorities are read and ignored: RFC 9113 deprecates them.
- Time. Nothing here has a clock, so nobody is sent away for being slow, and there is no `date`.
- Hearing while there is something to say: the input is only read when no handler can go on.

## How it works

**A stream's life** is what one side says and what the other side says, side by side, until it is reset: `half ∥ dual half until reset`, a
`protocol` of [`serpula/`](../../serpula#machines). So the half-closed states aren't written down, but [`agar/`](../../agar) draws them, from `diagram`. Each letter has the same deed, `s.deed`: the automaton only knows
whether something may happen now. What it doesn't want goes to `next` of the source, and here that is `unwanted`, an error. `phagy` compiles it, and it
waits for the next letter by `shift`, so the state of a stream is a continuation, in `s.go`. If the deed goes wrong, that one is still there, and
is given `"reset"`.

**Handlers** are continuations too, in `s.waiting`. `wake s` puts a stream in the queue `ready`, and `run_ready` goes on with each in turn. One with much to say
goes to the end of the queue after each frame.

**Errors** are thrown: `broken code` ends the connection, and `refuse s code` a stream. The numbers are those of RFC 9113, section 7.

**Windows.** What a connection takes is given back at once, and what a stream takes when it is heard. Sizes can be over 2^30, so they are added and compared with the
functions of [`spore/text.hypha`](../../spore/text.hypha), and `largest` is computed, as a number that large can't be written in a program.

**Closed streams** are in `gone`, the last 200 of them, each with whether it was this side that reset it: then what still comes is no error.

**Frames in a row**, those of one long list of fields and the first of a connection, need no state: `whole_block` and `first_steps` just read the next one.

**Huffman's code** (1952) in HPACK is canonical (Schwartz and Kallick 1964): the lengths alone give it. `lengths` has one for each byte and for the end,
as a letter, where `a` is 5 bits. `rows` has the bytes that take 1 bit, 2 bits and so on. While reading, `last` is how far the bits so far are past
the first code of their length.

**Tables.** `newest fs room` has as many of the newest fields as there is room for, and that is all there is to forgetting old ones, and to a new size.
Fields that are secrets are sent so that nobody keeps them (RFC 7541, section 7.1).
