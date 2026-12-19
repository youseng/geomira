# ADR-0106. Discovery results follow their inputs

## Context

Adding a claim or an assumption can keep the exact same object array. The old
`sameFigure` returned true immediately for that array. Changing an assumption
could leave a position actionable even when the search would have rejected it.
A disabled button alone would still leave older event handlers, canvas drafts
and worker callbacks able to act on the new figure. Conversely, style changes
made the claim verdict disappear from branch diagnosis even though its inputs
were unchanged.

This decision closes the result identity gate in
[claims-reactivation](../claims-reactivation.md). It amends the presentation in
[ADR-0035](0035-finder-and-special-positions.md) and
[ADR-0036](0036-branch-fix-diagnosis.md) and preserves the separate local and
global source documents of [ADR-0028](0028-pre-beta-review-round-2.md).

## Decision

1. Compare the ordered objects by id, name, managed ownership and definition.
   Compare claims and assumptions independently by order, id, kind, optional
   claim name and argument expressions. Use kernel structural equality,
   including selectors and exact literal values. A shared array avoids only
   its own comparison. Renaming counts because both statements and proposed
   definitions use the old names. Style, viewport and annotation edits that
   leave these inputs unchanged keep a result fresh.
2. Every search keeps its original immutable request. Its object identity
   distinguishes two runs even if the worker reuses a number. Only the active
   request may report progress, stop at the time budget, fail or finish.
   Check the reported job kind, seed and effective finder or position budget.
   Each draft must agree with the original figure after replaying its proposed
   definition changes. A position may alter literals at one input path only.
   For fixes check the claim's active regime and the regime and sample count
   of each returned verdict. A fresh global orientation verdict takes
   precedence over a fresh local mixed verdict, as in the Claims panel.
3. Observe the live editor and verdict stores while the panel is closed too.
   When the inputs change, cancel pending work, remove affected highlights and
   close affected drafts. Completed results retain their original names and
   show a stale notice with disabled actions. Undo to matching inputs can
   restore a completed result. It cannot restart cancelled work or reopen a
   draft. Replacing a figure clears every search, even with identical contents.
4. Recheck the current run, live document and proposed member when dispatching
   an action, including after a pending save. A preview or newly opened
   position takes its changed definitions from the search and its styles and
   annotations from the current figure. A class or fix still uses one editor
   history entry. No worker payload, saved format or release flag changes.

## Consequences and alternatives

Reference equality alone rejects harmless styling. Comparing only construction
keys misses claims, assumptions, names and branch changes. Printing the whole
document to compare it on every edit would also track layout and cost a full
serialization during a drag. Structural comparison can stop at the first
changed input. Idle searches require no comparison on a drag frame.

## Regression coverage and frozen tests

Before the fix, `apps/web/test/discovery-runs.test.ts` reproduced both edits on
a shared object array, a mismatched fix regime and callbacks from a reused id.
The frozen assertion and its title now require a claim-only edit to invalidate
the result. The mock result helper, its imports and three callers now echo the
request seed and effective budget. The clear-on-open test now creates a draft
from a completed hunt and checks that it was visible before clearing it.

`apps/web/e2e/flows-discovery.spec.ts` gains assertions only. On the original
build a new claim left a finder result fresh, a new assumption left a position
fresh and changing a color made the fix action disappear.
`apps/web/test/discovery-actions.test.tsx` exercises the panels, captured
actions, late callbacks, undo, replacement, branch regime and retained styles.
