# U

Type theories, as hypha keywords. `Π/` is the type checker, and the others are on top of it, each a set of files that adds to it.
In the text, the theory in `Π/` is called UΠ, and so on.

| Directory | Contents |
|---|---|
| [`Π/`](Π) | a type checker as hypha keywords: Martin-Löf type theory with data types, and recursion that must terminate. Other files can add to it |
| [`≡/`](≡) | `Π/` with cubical paths and quotient types; `nbe.hypha` proves a normalizer correct in it |
| [`□/`](□) | `Π/` with code as a value, after layered modal type theory: programs that write and read programs |
| [`Γ/`](Γ) | a library in `□/`: code with variables, in a context. And ϝ with types |
| [`⇓/`](⇓) | `Π/` with `run`, and `repr`, which says what a name is when a program runs |
| [`÷/`](÷) | `Π/` with proofs that only matter by being there |
| [`μ/`](μ) | `Π/` with another `data`: types from descriptions, with one induction for all |
| [`ν/`](ν) | `μ/` with codata from the same rows: streams, and machines that go on |
| [`⌢/`](⌢) | `Π/` with bridges: what a definition does to related things, and theorems from types |
| [`refused/`](refused) | what both checkers must refuse: paradoxes, and programs at random with one thing broken |

    node spore/spore.mjs gen/hypha.vau U/≡/nbe.hypha   check a proof
    node spore/spore.mjs gen/hypha.vau U/□/demo.hypha  write, read and run code
    node spore/spore.mjs gen/hypha.vau U/Γ/demo.hypha  code with variables, and typed operatives

What types and terms mean is said with [`⊢/`](../⊢), and matching on code is unification in [`菌連/`](../菌連). Those two are not in
here, since they are of use without types: `agar/` draws with the first. Outside of here, only `find` in `菌連/`, with its examples, uses these theories.
