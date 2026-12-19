# ADR-0205 • The line of centers is perpendicular to a common chord

## Context

On the nine-point figure, auxiliary searches can reach a perpendicular connecting a side midpoint and a vertex–orthocenter midpoint. A long angle chase made that routine consequence look significant. In the same drawing the altitude feet already belong to two circles whose diameters have those midpoints.

## Decision

As [chord rows](../../packages/discovery/src/angle-closure.ts) are emitted, remember the first centered circle for each unordered pair of distinct finite marks. A second such circle with a distinct finite center gives one perpendicular. Both centers are equidistant from the two marks, so they determine the same perpendicular bisector. Include the two center witnesses, all four incidences and all direction changes in the derivation. The existing per-circle mark bound applies, and the index requires at most one insertion per emitted chord.

## Consequences

[Tests](../../packages/discovery/test/common-chord-normal.test.ts) check 48 triangles including reflections, exact rational and modular decisions, collapsed vertices, wrong substitutions and two necessary shown premises. The [nine-point example](../../packages/discovery/test/trivial-facts.test.ts) again needs only the circle, its diameter class and the three orthic bisectors.

## Alternatives

Filtering perpendiculars by their labels would lose real discoveries. Testing all pairs of circles would also duplicate the work already done for chords.
