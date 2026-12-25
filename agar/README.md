# agar

Mold's source, drawn by mold: a page of HTML whose text is the source.

| File | |
|---|---|
| [`agar.hypha`](agar.hypha) | the command. Reads files, and says where names are from |
| [`gloss.hypha`](gloss.hypha) | the boxes around text |
| [`diagram.hypha`](diagram.hypha) | automata as states and arrows |
| [`html.hypha`](html.hypha) | those as HTML |
| [`agar.css`](agar.css) | what the boxes look like |
| [`page/`](page) | the page in a browser, where source can be changed |
| [`cards.hypha`](cards.hypha), [`hand.hypha`](hand.hypha) | a file with a gloss of its own, and one that uses it |
| [`litmus.hypha`](litmus.hypha) | examples of glosses that must hold |

    node spore/spore.mjs gen/agar.vau file ...  > page.html

## Glosses

A gloss puts boxes around text, and never adds, drops or moves any: `made_by` stops if it does. So the text of a drawing is its
file, and an edit of the drawing needs no way back. What it gives up is showing code in another order.

It is an answer of [`former`](../⊢), for the keyword that a group starts with, or the one after its first `=`:

    former "rule":
      gloss start lines = boxed "rule" [start, boxed "over" (each_boxed "premise" (but_last lines)), boxed "under" (last lines)]

`lines` are the groups below, drawn already, and `start` is what is before them. `"|"` is for alternatives with lines of their own.
`call inside = ...` is for a call in parentheses, `(card "♠" "A")`. Any file can have glosses: they count in files that use it.

A word can have one too: `word w = ...`, here for `true` and `false`. Every other word gets a box for what it is: `keyword`, `operator`,
`builtin`, `local`, or none for a definition of a file. That isn't a list of words, but what the name means where it is, so a file's own
keywords and operators are coloured like those of hypha, and a parameter named `map` isn't. DrRacket colours names by their binding too
(Findler and others 2002).

    former "true" "false":
      word w = boxed "constant" w

Comments and brackets have boxes too. In a readme, what is indented or in backticks is drawn as `code`, and so is a file in ϝ. There
names mean what they do in hypha, `anywhere`, and nothing is known of groups or local names.

The boxes come after small views in Pharo's inspector (Chis and others 2015), and representations over text in Lorgnette (Gobert and
Beaudouin-Lafon 2023), where each needs a way back.

## Diagrams

`picture x = ...` is an answer for what a definition is, not how it is written. `x` is its value, or what it gives for `0` if it is a
function, and the drawing goes below the definition. `chart` of [`serpula/`](../serpula) has one, so

    def diagram _ = chart connection

shows the state machine that serpula makes of `connection`, also while it is being changed. `graph` is the same with names of your own for the states. There is an example in [`hartig/tcp.hypha`](../hartig/tcp.hypha).

A picture is a box around nothing. What it says is in attributes, so the text of a drawing is still its file. It has to run the file it is in, so
that shouldn't print anything.

The first state is dark, and one that nothing leaves has two borders. An arrow says what happens, and after `/` what is done, as in Mealy's machines
(1955), unless that is always the same. What doesn't leave a state is written in it. What does the same in every state is drawn once,
from *any state*, much as in statecharts (Harel 1987).

## How it works: agar.hypha

`placed` is mycelium's table with another rule for atoms, which gives `[%at, line, text]`. So the parser is the same, and trees have
positions. `pieces` is all text in order: `[what is before it, the token, its line, is it the first there?]`, where a string is a list
of its parts, and so is a gap with a comment.

`names_in` is a table of `[file, line, sort]` for names, by what fruiting's scopes say: `use` keeps what a name means the same object, so a
name is from the file that has the same. For most of what comes with hypha the line is `false`. The third is what `sort_of` says it is,
or `defined_sort`, as in `U/Π/` all names of a program are made like keywords.
`language_lines` has the lines of `hypha/language.hypha` that define keywords. `drawing` takes what draws from `html.hypha` as it is
now, not as it was built, so a change there is seen at once.

`whole_page` is for `page/`: it fills in the marks in `page.html`. Files in `gen/` are kept there as they are, for mold in the browser.

## How it works: gloss.hypha

A drawing is text, a list of drawings, or a box. `form` is what kind of box it is, and `target` where a link goes, which keyword
made it, or where a group is.

`upto gs ps` divides pieces where the first of the groups starts. `bound_in g` has the names a group binds: they are looked for in
the text, after `def`, `\`, `let` and in `(x : A)`, as fruiting's scopes are gone by then. So a name that another keyword binds is taken
for one of the file, if that has it. Those in patterns are only `name`s.

## How it works: diagram.hypha

This is the way of Sugiyama, Tagawa and Toda (1981). `turned` finds the edges that go back to a state on the way to them, and turns them, so that nothing goes
around. `ranked` puts each state below all that lead to it. In between there is a rank for what the arrows say: words are nodes too, as
in dot (Gansner and others 1993), and so is each place where a line passes a rank, so that no line goes through a state.

`settle` moves the nodes of a rank to the middle of what they are linked to, in that order, and then apart: `packed` once from the left and once
from the right, and halfway between these. `swept` does so down and up, a few times. Nothing counts crossings, so some could be avoided.

ϝ has no division, so `divided` is here, by doubling.
