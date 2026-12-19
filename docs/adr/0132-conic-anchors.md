# ADR-0132 • Separate the curve from its parameter origin

## Context

The conic through five points is unchanged by permutation of the points. Its parameter origin is the first point. Equating the two origins after swapping the first two points caused a spurious equality, hiding the equal sides in an unrelated equilateral triangle. A movable glider at the origin could also become permanently identified with that origin.

## Decision

Remove the merge by curve class and parameter. During instantiation of the kernel's guarantees and map data, give a generated parameter a common key only when it refers to the same object ID with the same literal pair. Track these generated expressions by identity within the term builder. No user expression receives such a key. The conic guarantee and its projective map can still refer to the same fixed point. Incidence on the underlying curve still respects permutation.

## Consequences

The [tests](../../packages/discovery/test/conic-anchors.test.ts) include 40 rational configurations, checks against false incidence, two independent coincident gliders, mixed origins and an end-to-end discovery regression. The [conic map tests](../../packages/discovery/test/conic-facts.test.ts) keep their full requirements. Two separately named copies can miss a shared anchor where it would in fact be safe.

## Alternatives

Removing all reuse would lose the fixed point of the map to a circle. Identifying a glider by its current parameter would tie independent inputs together after dragging. Comparing the figure alone loses the coordinate frame.
