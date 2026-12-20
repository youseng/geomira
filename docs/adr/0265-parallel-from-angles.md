# ADR-0265 • A parallel pair found through angles

## Context

A short angle derivation can reveal two parallel lines. For example,
reflection and a bisector can give a direction that was not apparent in
the original drawing. Hiding both lines leaves the user to reconstruct
the relation from less useful angle statements.

## Decision

Extend [the converse display rule](0259-angle-converses.md)
to a checked parallelism with an actual angle derivation. Require a stated
angle equality, a displayed equality of ordinary or directed angles, or
an integer combination using a bisector and another kind of angle row.
The same exclusions for reflected and inverted families apply to a
multirow chase. Use **Parallel from angles** with its real cost. The
classification works with named lines and inline joins, just as the
angle witness does. No new equation enters the closure.

## Consequences

The [classification](../../packages/discovery/src/explain.ts) is used in
screening, ordinary confirmation, ranking and indexing. A checked result
stays in tier 2, with all prerequisites retained. Parallelism by construction
and the immediate parallel of two normals still stay in the index.
[Tests](../../packages/discovery/test/parallel-from-angles.test.ts) cover
48 rotations and reflections, both kinds of alternate angle equality,
a missing equality and the common normal. A [UI test](../../apps/web/test/discovery-converse.test.ts)
checks its short label.

Showing every parallelism would repeat many direction and midline facts.
Changing the cost of a short bisector derivation would also misstate the
actual work.
