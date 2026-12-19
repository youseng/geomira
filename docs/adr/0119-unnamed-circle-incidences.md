# ADR-0119 • Incidences with an unnamed axis, polar, contact or common point

## Context

In a published solution, the decisive step can concern a point that has no mark in the drawing. The [supplementary search](0115-auxiliary-constructions-in-discovery.md) can already test expressions over the existing claims. The solution review on development also found repeated accounts of the same configuration, including the three readings of a common point of three circles.

## Decision

Interleave four additional [scans](../../packages/discovery/src/auxiliary-circles.ts) inside the same 20,000 attempts, 64 proposals and ordinary local-test budget. An attempt includes an unsuccessful comparison. No new claim kind, arity, literal or benchmark credit is introduced.

- For two distinct circles with a defined radical axis, consider points away from both circles. Leave a named line or a join of two marked common points to the ordinary line search. For four circles try the three axes through the first circle. Using only three circles would just ask for the radical center.
- Try a conjugate pair of marks relative to a circle. Choose the polar of the earlier mark. Leave points of tangency and inverse pairs to the corresponding constructions.
- Look for the unmarked second intersection of two circles with a marked common point on a third circle. Try a single incidence per unordered triple. Both roots must be distinct and the second one must be finite. Use full circles for these three scans.
- On the joins already available, try the foot of another marked point on a circle. Omit an existing foot, the center as source and projections starting on the target circle. The latter frequently repeat a diameter construction.

These comparisons only choose proposals. They cannot establish a premise or move a fact to the hidden list. A check uses the original expression and all of [ADR-0110](0110-confirming-and-ranking-discovery.md).

## Consequences

More discoveries can be added in one edit. The bounded search can miss an alternative spelling or use its allowance before reaching a circle. [Tests](../../packages/discovery/test/auxiliary-circles.test.ts) exercise the exact rational rung, the two polar choices, common and concentric circles, projections and existing inverse constructions.

## Alternatives

Trying every nested expression makes the workload unbounded. Inserting auxiliaries in the document would change the figure the solver is investigating.
