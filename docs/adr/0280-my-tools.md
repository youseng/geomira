# ADR-0280 • My tools: making commands without typing

## Context

ADR-0279 lets a figure define commands, but only as text. The maintainer asked that a beginner can
make one, use it like any other tool and keep it. This is the second of the three approved stages.
SPEC §1 rules out accounts and a server, so what is kept stays in the browser.

## Decision

1. In the app a command is a **tool**. A group, **My tools**, stands before the
   palette. It lists the tools of the figure and the saved ones. A phone's strip has it once there
   is a tool. **⋯ → My tools** opens the list at any time. It has its own place among the toolbars, so no key or position of a built-in tool moves.
2. **Make a tool** starts from the drawing. The chosen objects are the results. What they are built
   from becomes the steps, and what can be dragged becomes what the tool asks for. Traces, solved
   positions and other things that belong to one figure are refused with the reason.
3. The form shows what the tool asks for, its steps and its results, beside a picture redrawn at
   each change. Any helper object or fixed number can be asked for instead. The same tool can be
   written as text. Both go through the reader of the language, so neither can save what a file
   could not hold.
4. A tool is used by picking its inputs, in order, as with a built-in tool. Numbers have fields
   beside the prompt, with their usual values. The first use puts the definition in the figure, in
   the same undo step as the object. Typing the name of a saved tool does the same.
5. Saved tools are in `localStorage` (`geomira.tools.v1`), as the text of the language. A saved tool
   keeps the tools it is built from. Text that this version cannot read is copied to
   `geomira.tools.unread` before anything is written, and the reader is told.
6. The figure's definition wins. When a saved tool has the same name and another definition, the list
   says so and nothing changes by itself. Changing a tool from the list changes the figure too, as
   one undo, and is refused with the reason when a use no longer fits. Deleting a saved tool leaves
   the figures that use it as they are.
7. **Expand to steps**, beside a selected object, replaces the tool with ordinary objects.
8. Own tools do not enter the recent or pinned tools: those are kept by built-in identifiers.

## Consequences

- `ToolId` gains `own`. The tables of built-in tools are keyed by `TableTool`, which leaves it out,
  so they stay complete by type.
- `packages/kernel/test/exports.test.ts`, `packages/lang/test/exports.test.ts` and
  `packages/editor/test/exports.test.ts` are frozen and only gain the new public names.
- The palette's pictures on a computer change, since a group is above it.

## Alternatives

- A tool as its own file type: one more thing to manage, and the figure already carries it.
- Copying a saved tool into every figure: files would hold tools they do not use.
- Updating a figure when the saved tool changes: a figure must not change without being opened.
