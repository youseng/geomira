# ADR-0224 • Compare drawn displacements from a common origin

## Context

Two sides can have equal length by construction and lie far apart in a polygon. Their directions may still reveal an axis that passes through neither side. Measuring equal lengths alone misses this relation.

## Decision

Take a pair of disjoint drawn edges with an established length equality. For a third drawn edge OT with distinct endpoints outside both pairs, move the first directed segment to O. Reflect the new endpoint in the line OT and compare it with the two possible orientations of the second segment at O. Keep only one representative, in drawing order. Skip marked endpoints, direct mirror correspondences and parallel segments whose displacements are merely fixed or reversed.

[The search](../../packages/discovery/src/auxiliary-displacements.ts) uses the ordinary auxiliary and pattern limits. An established equality is a search filter. It does not imply the reflection. Screen and check the full equality with the two translations and the reflection as inline arguments.

## Consequences

The solver can use the equality directly without inserting translated points into the drawing. [Tests](../../packages/discovery/test/displaced-edges.test.ts) verify both orientations, local motion and rational values. Controls cover a different turn, parallel segments, a directly reflected edge, a named intermediate and exhausted search limits.

## Alternatives

Checking every pair of directed segments against every join makes the search grow with the sixth power of the point count. Restricting the search to edges marked in the drawing keeps the connection with the geometry visible.
