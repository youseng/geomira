# ADR-0114. Checked discovery results and readable derivations

## Context

A solver needs to distinguish an unexplained relation from a long angle chase,
a recognized point and a familiar theorem. A search can also retain thousands
of short consequences. Some have a derivation but have never undergone the
local test. Turning their keys directly into statements would publish an
unchecked assertion. Limiting those lists to their first page would violate
[ADR-0039 decision 8](0039-no-trivial-facts-in-what-is-special.md).

## Decision

1. Present the five tiers in order, keeping the engine's order within a tier.
   Show long derivations with the rule family and cost. Name identified points,
   including the vertex or Kimberling index where applicable. Fold standard
   members by their three vertex ids, independent of vertex order. Show the
   first triangle spelling, the number of members and distinct theorem names
   on the summary. Each member retains its reason and its original address.
2. Use the same card for every checked statement. Require a local holding
   verdict with the requested sample budget and a true check on the drawing.
   Show the rungs and counts supplied by the engine. For individual claims,
   show the drawing's rung separately if it differs. A class uses the combined
   evidence of its links. Its last verdict alone cannot describe every link.
   Show the exact claim line for each link using the same expressions as the
   editor, including nested constructions. A class also gets a compact chain
   when the links share a left side.
3. Count hidden entries at their parent and retain the separate construction
   list. When a page opens, inspect up to six entries in order using
   `inspectHidden` (ADR-0110). The address is the original parent index or
   `construction` and the member index across both storage batches.
   Pages have previous, next and direct number entry. Pending entries expose
   no statement. A failed check shows its entry number and reason. Inspection
   uses the existing main-thread slice loop, with a target of 8 ms between
   yields, and never starts a public Test or branch-fix job.
4. Derivations open on demand, in batches of 64 steps. Show the displayed
   premises actually used, each rule, numbered dependencies, signed
   multiplicities and outputs. The older prefix of available facts in
   `HiddenFact.parents` does not establish which ones the derivation used.
   Resolve object names against the original figure and expand temporary
   terms from the result. Distinguish supporting curves from range-sensitive
   incidence. Intermediate labels are for reading only. Every editable claim
   comes from tested expressions.
5. Follow [ADR-0106](0106-discovery-result-identity.md) at dispatch and at
   every scheduled inspection slice, including delivery. Unsubscribing or
   switching page abandons unfinished checks. Input edits synchronously end
   pending checks even if followed immediately by Undo. Keep completed checks
   with their list for reuse while the result stays mounted. Earlier results
   retain their names and carry a stale notice. Disable their edits.
6. Hover and keyboard focus highlight only the active member. Keep keyboard
   focus on the card when Add disables itself. Before editing, check the live
   figure, run and member identity. An inspection must still refer to the
   same stored entry, with matching claim data. Add missing class links in
   one undoable batch and single statements in one edit.

When a segment, ray or arc appears directly in a tangency or concurrence, explain that the full supporting curves are used. Range still matters to `on`. For harmonic points the cross ratio can also be −1 on a circle. Keep each [convention note](../../apps/web/test/discovery-carriers.test.tsx) separate from the literal claim.

## Consequences and alternatives

Checking every retained entry during the search would spend the local test
budget on short consequences before the solver sees the top results. Demand
checking incurs a wait on a newly opened page. A single generator step can
exceed the slice target. Completed inspections use memory proportional to the
entries visited. Collapsing a list releases its member views and outstanding
work. Leaving the panel may release the cache too.

A flat list would repeat standard theorems and bury the unexplained findings.
Showing only a derivation cost would prevent the reader from inspecting the
actual premises. Formatting the witness vocabulary separately keeps the
language printer and editor independent of internal discovery keys. New
witness forms need a matching rendering check.

## Coverage

The web tests `discovery-cards.test.tsx`, `discovery-derivation.test.tsx` and
`discovery-inspection.test.ts` cover tier order, folding, current and local
evidence, named steps, pagination, cancellation, stale actions and undo.
The ADR-0106 action fixture now supplies the drawing verdict returned by the
finder. This decision changes neither the public feature gates nor the saved
document format.
