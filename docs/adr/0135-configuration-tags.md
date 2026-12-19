# ADR-0135. Label configurations and suppress immediate angle restatements

## Context

The maintainer wants familiar configurations such as the nine-point circle to
be visible by name. An immediate restatement of an incidence adds little to
the working list. The distinction matters even on a phone with every group
closed.

## Decision

Show a **Configuration** label beside the names on each tier 4 summary.
Each expanded member also carries the label. A separately tagged observation
keeps its tier and name. A label alone never authorizes a deduction or moves
a hidden item into a visible tier. See [ADR-0114](0114-discovery-results.md).

Keep short consequences in the inspectable count. In particular, when four
distinct marks are already known to lie on one circle, opposite angles in
their cyclic order are supplementary. With endpoints A,C the other vertices
must lie on opposite open arcs. If both are on the same arc, their ordinary
angles are equal and need not add to 180°. The existing direction calculation
and current-figure check distinguish those cases. Neither a right angle nor
a drawing that happens to look cyclic is a general reason to suppress a sum.

## Consequences

A reader can see that the nine-point circle or Euler line was recognized
without opening the whole list. A student who needs the actual checks can
open the group. No numerical check, library premise, tier threshold, cap or
benchmark definition changes.

[Card tests](../../apps/web/test/discovery-cards.test.tsx) check the closed
and expanded states. [Cyclic tests](../../packages/discovery/test/cyclic-trivia.test.ts)
check 28 placements with both vertex orders and the visible finder result.

## Alternatives

Hiding all standard configurations would also remove the navigation by name.
Showing every angle consequence inside the configuration would dilute it with
facts the reader can immediately recover from the same four marks.
