# ADR-0288 • Present a lesson from Examples and turn views into a handout

## Context

A teacher may want to try a lesson while another drawing is open. The
editable examples in ADR-0103 and the handout in ADR-0097 already work
offline. A lesson can use those same paths. In the reflection example
two consecutive views can have different questions over the same drawing.

## Decision

Bundle six ordinary version 1 documents in `examples/lessons/`. Each
starts at its first question. A new drawing answers the question and
inherits it. The next question can then use that drawing. The first lesson
keeps ∠BHC visible when ∠BAC and the two right angles appear. Its final
note distinguishes the acute case from an obtuse angle at B or C.

Mark each entry **Lesson** and offer a **Lessons** collection. Keep the
existing **Open example** action for editing. **Present** closes the dialog
and starts a separate editor state with the selected example. The current
drawing, recovery identity, pending draft and undo history stay in place.
On return, restore focus to Examples.

Take a public copy with `withoutNotes` (ADR-0285) before composing a
handout. **Add all views** uses the presented layers and framing. Unlisted
layers stay hidden. Saved drawing and claim marks start off. A view with a
saved frame fits that whole world rectangle. Views with no viewport share
one fit. Preserve the earlier behaviour of applying a single view to a
manually edited figure, with support for its saved frame.

Join consecutive diagrams when their visible objects, order, opacity and
framing match, using the same comparison as the Views panel (ADR-0284).
Print distinct questions in order on separate lines. Questions can contain
line breaks and formulas. Reuse the untouched initial diagram when it is
selected, so the current drawing cannot precede the first question by
accident. Otherwise insert after the selected section. Keep the author's
writing and any edits to the handout.

## Consequences

The original eight classical examples and the contest collections stay
unchanged. The All examples count in the frozen `shortlist.spec.ts` gains
six entries. Check the original 178 entries separately and require six
lessons. Include the new files in the TeX and Asymptote compilation job.
Exact arithmetic tests check the lesson relationships at their starting
positions and after moving the suggested points, including both obtuse
cases in the first lesson. These checks cover sample configurations.

## Alternatives

Opening the example first would replace the workspace. Embedding a second
lesson format would duplicate the view editor and file reader. Joining
only by layer names would miss equal drawings on different sets of empty
layers. Joining across intervening drawings would reorder the lesson.
