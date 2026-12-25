# 9p

9P2000, the file protocol of Plan 9 (Pike, Presotto, Thompson and Trickey 1990; this version is of 2002), for servers and clients, as programs for
[`wasm/wasm.hypha`](../../wasm/wasm.hypha).

| File | |
|---|---|
| [`messages.hypha`](messages.hypha) | all messages, as bytes and back |
| [`files.hypha`](files.hypha) | files, in memory or made by functions, and who may do what with them |
| [`serve.hypha`](serve.hypha) | serves a tree of files |
| [`ask.hypha`](ask.hypha) | asks for files, many at once |
| [`server.hypha`](server.hypha) | a server with a text and a pipe, where others can put files too |
| [`client.hypha`](client.hypha) | a client that lists, reads, writes, makes and removes files |

As in [`http2/`](../http2), a program speaks on its input and output, and one process is one connection. In a shell where `wire` is a fifo:

    SPORE=client.wasm node spore/spore.mjs glenda list / read hello < wire | SPORE=server.wasm node spore/spore.mjs > wire

`also` between words starts something that happens at the same time. `9pserve` of plan9port lets many clients share one server.

## Use

`serve root` serves a tree:

    def main _ = serve (folder "/" [text_file "hello" "hello from hypha\n", device "zeros" zeros nobody])
    def zeros f r from n = new_text n
    def nobody f r from t = refuse "read only"

The functions of a `device` are called for every read and write. `pause r` waits until something else calls `wake r`, and only this one request waits.

`talk user tasks` calls each of `tasks` with a task `t`, for `read_file t path`, `write_file t path text`, `files_in t path` and others. They are
written as if there were no others, but while one waits, the rest go on. If one goes wrong, that is said, and what it had open is closed.

## What isn't here

- Proving who you are: a server believes the name it is told, and refuses `Tauth`.
- Time. Nothing here has a clock, so files are from 1970, unless a client says otherwise.
- `DMEXCL`, files that only one can have open, is kept but means nothing.
- The extensions for Unix, 9P2000.u and 9P2000.L.
- Groups with members: everyone is only in the group of their own name.
- Hearing `Tflush` while a device works, and not waits.

## How it works

**Messages.** `messages` is a table with a line for each request and its answer, in the notation of section 5 of Plan 9's manual:

    110 walk (fid[4] new[4] names[s *]) → (files[q *])

makes `Twalk`, which is 110, and `Rwalk`, which is 111. The names of the parts are only for who reads it. Each message keeps its `layout`, a letter for each part:

| | |
|---|---|
| `1` `2` `4` `8` | a number of so many bytes, the lowest first |
| `s` `d` | text with its size before it, in 2 or in 4 bytes |
| `q` | the 13 bytes that say which file it is |
| `S` `Q` | many of them |

`parts_out` and `parts_in` go from a list to bytes and back by the same letters. `about_file` is what a directory says of a file, and is no message.
A mode is there as two numbers of 2 bytes, as that of a directory is too large for an int.

**Nothing** is a number with all bits set, everywhere in 9P: no tag, no proof, and in `Twstat`, no change. So it is `void` here.

**A request** gets the answer that its function gives, from `answers`, or `Rerror` with what was thrown. One that waits is a continuation in
`r.waiting`, and `Tflush` only forgets that. The client has the same on its side: who waits, for each tag.

**No automaton.** A file someone has is open or not, and that is `h.mode`. Written as a regex of [`serpula/`](../../serpula) it would say no more.
