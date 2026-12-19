# ADR-0229 • Two bisectors on one line

## Context

Two triangles can share a vertex and both side lines even if they have no other named vertex in common. Their incenters can be on the same bisector. Reporting the resulting alignment as unexplained then makes it hard to notice a different incidence through their orthocenter.

## Decision

[Check the arm directions](../../packages/discovery/src/angle-alignment.ts) of defined internal and external bisectors, including construction guarantees. Require a common vertex, two distinct directions and a resolved turn for each ordered pair of arms. Sort the directions identically in both pairs and account for the swap in the sign.

Reversing one arm negates the turn and exchanges the two bisectors. Reversing both preserves the turn and the bisector line. Change the sign once for an external bisector. With matching signs the lines coincide. Fix all witnesses before merging any lines and rebuild the incidence index. A perpendicular to the common line can then be explained from either construction.

For a general triple of distinct marks, try each vertex. If twice the difference of the two directions is zero modulo 180°, the arms are parallel or perpendicular. A reliably nonzero dot product excludes the latter. Apply [the determinant error bound](0160-reliable-orientations.md) after a quarter-turn of one vector, and record the exclusion of a right angle. This second rule works with [displayed angle relations](../../packages/discovery/src/angle-lattice.ts) too. It requires a lattice witness for the doubled row and adds no divided row to the lattice.

## Consequences

[Constructed cases](../../packages/discovery/test/shared-bisectors.test.ts) exercise both senses, exchanged arms, one or two reversals, reflected triangles, incenters, an altitude and accidental incidences. [Tests with displayed premises](../../packages/discovery/test/bisector-crossing.test.ts) also check that the route needs both bisectors and works for every choice of first mark. An unresolved sign keeps the route unavailable.

## Alternatives

Dividing by two in the lattice loses a branch. Checking only the final collinearity fails to explain why subsequent perpendiculars on either of the two lines are routine.
