# browse

A sketch: mold's source as HTML, whose text is the source.

| File | |
|---|---|
| [`browse.vau`](browse.vau) | pieces of text with positions, and what names mean, from mycelium and fruiting |
| [`browse.hypha`](browse.hypha) | `layout`, asked of `former`: which boxes go around a group |
| [`browse.css`](browse.css) | what the boxes look like |
| [`cards.hypha`](cards.hypha) | an example: cards that are code |
| [`host.js`](host.js) | what mold needs of a page: files to read, and somewhere to write |

    node digamma/digamma.mjs browse/browse.vau file ...

A layout may put boxes around text, in order, and never adds, drops or moves any. So the text of a drawing is its file.
