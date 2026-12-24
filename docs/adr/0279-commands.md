# ADR-0279 • Commands: tools a figure defines

## Context

The maintainer asked for custom commands: define the Apollonius circle once, then create it like
any other tool. A beginner should find this easy, and a command should be able to do whatever the
built-in tools can. SPEC §1 listed macros under Phase 2, which v1 code must not mention.

The maintainer approved three stages: the engine and the text (this ADR's first part), making and
keeping tools without typing, and extras with ready-made examples.

## Decision

1. Macros leave Phase 2. They are called **commands**.
2. A command is data: a name, inputs, steps and results. A step is an ordinary definition over the
   inputs and the earlier steps, with any tool, selector, number calculation or earlier command.
   There is no JavaScript: a shared link must not run someone else's program.
3. The definition is part of the figure (`Document.commands`), so files, links, undo and autosave
   carry it. In the text it is a block from `command name(A: point, k: number = 2)` to `end`.
4. A use stays a call, `c = apollonius(A, B, 2)`. `Registry.forDocument(doc)` gives the tools of a
   figure: the built-in ones and its commands. The shared registry never changes. `name.P` is step
   P, and `D, E, F = medial(A, B, C)` names every result.
5. Evaluation runs the steps. An undefined step makes the result undefined with the first cause:
   `apollonius: division by zero`.
6. Everything that reasons about a construction reads the steps, not the call. `expandDocument`
   writes the steps out as hidden objects for claims and Asymptote. `inlineCommands` writes them
   into the objects for discovery, which lists the objects it is given. `restoreCommands` turns a
   sample or a special position back into the figure as written.
7. Law K1: any object made by a command has the same value, bit for bit, as the object built from
   the same steps, over the doubles, Q and mod p, as used, written out and written in. Law K2:
   figures with commands survive print and parse in both notations.
8. A command cannot use itself, and cannot hold what belongs to a figure: something to drag, a
   trace, a condition. Limits: 12 inputs, 200 steps, 2000 constructions with the commands inside,
   200 commands in a figure.
9. Replacing a definition changes every use in one undo, and is refused when a use no longer fits.
   A command in use cannot be deleted. Expanding a use makes ordinary objects.
10. An object takes the style of the step that gives it, under its own fields, so a change of the
    command's colour reaches every use. `hidden` and `noimage` are not taken.

## Consequences

- The kernel gains `mapExpr`, `Registry.forDocument` and the command modules. A figure without
  commands takes the same path as before; no existing value, print or baseline changes.
- Older versions of Geomira report an error on the lines of a command.
- The verdict of a claim names the selectors inside a command at the object that uses it.
- `packages/kernel/test/exports.test.ts` and `packages/editor/test/exports.test.ts` list the new
  public names. Both are frozen, and only gain entries.
- The size of a figure (SPEC §3.1) counts a radius inside a command as it counts one outside.

## Alternatives

- Write the steps into the figure at once and forget the command: simple, but the figure fills
  with helpers and changing the definition changes nothing.
- JavaScript in a command: more power, but opening a link would run code from its author, and the
  exact checks could not read it.
- One object with several values: every list, style and claim would need a way to name a part.
