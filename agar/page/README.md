# agar/page

All of mold on one wall, in a browser: to zoom, to follow names, and to change. It is hypha, compiled to JavaScript.

| File | |
|---|---|
| [`make`](make) | `agar/page/make dir` writes the page there. It needs a web server: `python3 -m http.server -d dir` |
| [`check.mjs`](check.mjs) | `node agar/page/check.mjs dir`: is that page right? |
| [`page.hypha`](page.hypha) | the program: what each press, pull and pinch does |
| [`inspect.hypha`](inspect.hypha) | the boxes around a group, and the glosses that drew them |
| [`change.hypha`](change.hypha) | editing, drawing again, running, undoing, and minimizing files |
| [`strings.hypha`](strings.hypha) | strings of slime mould from a definition to where its name is used |
| [`names.hypha`](names.hypha) | names that mean the same light up |
| [`treemap.hypha`](treemap.hypha) | directories as boxes around their files, which flow over as many columns as fit |
| [`wall.hypha`](wall.hypha) | zooming, and the map that can stand in for text from afar |
| [`say.hypha`](say.hypha) | the line below, switches, and what the browser remembers |
| [`dom.hypha`](dom.hypha) | the browser, as instructions |
| [`page.html`](page.html), [`page.css`](page.css) | what is there before the program |
| [`iosevka/`](iosevka) | the font: Iosevka 5.3.1 (Renzhi Li 2015), half as wide as it is high, cut down to what mold's source needs |
| [`host.js`](host.js) | runs `gen/spore.wasm` in a worker, with files from memory |

`host.js` is JavaScript by hand: WASI, as `spore/spore.mjs` gets it from node.

The page changes files, not the mold that draws them: an edit is kept in the browser, and drawn by `gen/agar.vau` with the changed files.
So a change to `gloss.hypha` changes how all is drawn, but one to `agar.hypha` needs `./build`.

The page of the newest `main` is at https://ianoiai.github.io/mold/. [`page.yml`](../../.github/workflows/page.yml) makes and hosts it after
each push, if [`check.mjs`](check.mjs) finds nothing wrong with it: a drawing's text has to be its file, for every file, and names have to lead
to where they are from. Then Chrome opens it, and it isn't hosted if it still says "Loading." `./check` makes the page too, but doesn't open it, and sees only
files that git knows.

## How it works

**The browser.** `get`, `put`, `call` and `new` are all of JavaScript that most of this needs, so `dom.hypha` has few instructions. Numbers
are floats, with `plus`, `minus` and `times`, since `+` is for ints. Strings of the browser stay as they are, and `same` compares them.
`on` listens, and what goes wrong in an event is said in the line below. `wait` is `shift`: the rest of the event goes on when the
promise has a value.

**State.** What is known of a file is on its element: `given` is its text at first, `written` as it is now, and `tall` how high it is. The
rest is in structs, one for each file here.

**Zooming.** While fingers move, only the layer they move is transformed, and `drop` does the rest when they let go. Files out of sight are
skipped by the browser (`content-visibility`), for which it needs to know how high they are. The sheet has a margin of a whole
screen on each side (`left`, `top`), so what is under the fingers can stay there also when all is narrower than the screen.

From afar, one painted picture can stand in for over 100 000 elements. `pixels` says if: 0 is real text, 1 is pixels, 2 is bigger ones.
Touch screens start with 1 and others with 0, and the browser remembers what was chosen. The outlines and names of
directories (`outlines`) are drawn over either, as thick from afar as from near.

Names are links without `href`, as Chrome follows where each real link is while a page moves, and there are 36 000. They say where they lead
in `data-to`. `agar.vau --parts file ...` draws files like that, for the page.

**Directories.** A treemap (Shneiderman 1992): each directory is a box around its files, and its size is that of its source. A box is some
columns wide, all as broad as each other, so that text keeps its size and its lines: a quantum treemap (Bederson, Shneiderman and Wattenberg
2002). As there, files keep their order, but directories come after them.

A file flows over its columns like a newspaper, so its area is about the same with any number of them. `plan k xs` cuts what has to fit
in `k` columns in two parts, side by side if that is wide and one above the other if it is high, until each is one file. `best_cut` looks for
halves whose heights will be alike. What is cut is a `plot`. A directory takes more room than its files do, and how much is only known
once it is planned, so `tried` plans a few times with what the last plan needed, and keeps the one that is largest on the screen. Only then
does the browser lay out text, for files with another number of columns.

What stays empty is a quarter: 25% on a desktop and on a phone, where it was 38% and 46% when each file had one column.

`settle` does this again when a file gets another height, and `steady` scrolls so that the file it is about doesn't move. A press on the
title of a directory minimizes it: `shut x` is the outermost closed one that `x` is in, or `x`, and its title stands for all that is in it, also
as the end of strings. Going to something in it opens it.

The painted picture is made anew after each `settle`, or at once if it is needed first, also during a pinch. So `paint_all` asks the browser
how large things look, as `z` only changes when the fingers let go.

**The header** is at the left in landscape, at the bottom on a phone held upright, where thumbs are, and at the top otherwise.

**What gets out of the way.** The line below is only there while it says something: about the name that is selected, or what a program
gave. `say ""` closes it, which a press on no name does, `×`, and `As ϝ` once more. `≡` leaves only itself of the header, and `steady` keeps the
files where they are on the screen.

**Strings.** Uses in a file run together at a knot. From the definition, two veins lead to it, with rungs between them, and twigs go on from there.
`wander` is a walk that is pulled back to the line, and to nothing at its ends. The dice always start the same, so strings stay as they are.

**Names.** A field of a struct is a function, so no other definition or parameter near its use can have its name.
