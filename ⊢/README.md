# ⊢

What types and terms mean, with `former`, and how they get their types, with `rule`. [`U/Π/`](../U/Π) and [`菌連/`](../菌連) are
written with these.

| File | |
|---|---|
| [`⊢.hypha`](⊢.hypha) | use this one for both |
| [`formers.hypha`](formers.hypha) | the table of what forms mean |
| [`notation.hypha`](notation.hypha) | `former`, which adds to it |
| [`rule.hypha`](rule.hypha) | `rule` |

## Formers

What a form means is a table: what it says to each question it has something to say about. Whoever asks says what is usual,
for forms that don't. Any file can add forms, answers for those there are, and questions.

    former "Π":
      read t v k = ...
      wrong = "a function"

What is there is kept, and it can also be for several: `former "%λ" "%under": ...`. An answer is written as after `def`, but it
can't call itself: in `same t a b k = ...` another `same` is meant. It becomes a definition of the file, such as `%Π-same`, and is compiled
like one.

| | |
|---|---|
| `how x what usual` | what `x` says to `what`, or else `usual` |
| `is_former x` | does `x` say anything? |

A form is named by a string or a symbol. `UΠ`'s types are such forms, and so are `菌連`'s terms. This is dispatch on two things, as
in the tables of Abelson and Sussman (1985): it is open in both, so neither a new form nor a new question changes the files that
are there.

## Rules

`⊢/rule.hypha` is for typing rules in the style of Turnstile:

    def application = rule f a:
      f ⇒ Π A B
      a ⇐ A
      [f, a] ⇒ B a

The lines are premises, then the conclusion. A name for an expression means its code before the last `⇒`, and its
value in a type. `rule` knows which names those are, so it writes each meaning in its place, once, and a rule is
compiled like any other function. What is written calls `infer`, `expect` and `typed`, which the file defines.

This is the notation of Turnstile (Chang, Knauth and Greenman 2017). `rule x y: ...` is a function of a scope `s` and typed
expressions `x` and `y`. Its lines are premises, then the conclusion:

| | |
|---|---|
| `x ⇒ A` | the type of `x` is `A` |
| `x ⇒ Π A B` | the type of `x` is a `Π`, of `A` and `B` |
| `x ⇐ t` | `x` has type `t`; from here on, `x` is what checking made of it |
| `x = e` | a name |
| `c ⇒ t` | the conclusion: code `c`, of type `t` |

The file using it says what is written, by defining

| | |
|---|---|
| `typed c t` | code `c`, of type `t` |
| `infer s x tag f` | `f` of the type of `x` or, if `tag` isn't `""`, of the parts of a type with that tag |
| `expect s t x` | what checking makes of `x`, if it has type `t` |
| `as_code x`, `as_value s x` | what `x` means in code and in types; `x` itself, if it isn't a typed expression |

In [`rule.hypha`](rule.hypha), `xs` are the names that can be typed expressions, and `meaning xs how c` is `c`, where they mean
`how` of what they are.
