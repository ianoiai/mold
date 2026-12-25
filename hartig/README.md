# hartig

Protocols: how mold talks with what isn't mold.

The name is from the Hartig net (Theodor Hartig 1842), where a fungus and the root of a tree trade. The hyphae grow between the cells of the root,
hardly ever into them, and minerals go one way and sugar the other. The tree is the internet, which was there first.

| | |
|---|---|
| [`http2/`](http2) | HTTP/2, for servers and clients |
| [`9p/`](9p) | 9P2000, Plan 9's files over a wire, for servers and clients |
| [`messages.hypha`](messages.hypha) | the keyword `messages`, for a table of what is on the wire |
| [`wire.hypha`](wire.hypha) | what these two share: bytes to read and to send, a message at a time, finding things by number, and `when`, an `if` with nothing else |
| [`tcp.hypha`](tcp.hypha) | TCP's connections, as steps from state to state |
| [`litmus-tcp.hypha`](litmus-tcp.hypha) | examples of those, and RFC 9293's diagram |

In HTTP/2 and TCP, what may happen when is an automaton of [`serpula/`](../serpula), and the numbers are in ordinary code beside it. 9P needs none.

## TCP

`connection` has a line for each of the 11 states of RFC 9293 (2022), figure 5, with its steps: `close / "fin" → FINWAIT_1` hears `close`,
does `"fin"`, and goes on as FINWAIT_1. [`protocol`](../serpula#machines) says how to read the rest. What a state has no step for is passed over, as a RST is in LISTEN. After
a RST, SYN_RCVD is always listening again, but in the RFC only if it was before, and didn't come from SYN_SENT. A segment can be more
than one letter: an ACK of our FIN, and then a FIN.

`diagram` is that automaton as a graph, which [`agar/`](../agar) draws below it, and which is tested against the figure.

`tcp run hear say` has the numbers. `hear` waits for an event and `say` sends a segment, so with `receive` and `send` it is an actor. It
is no more than a sketch: there are no windows, no sending again, and no checksums, and timers are events from elsewhere.
