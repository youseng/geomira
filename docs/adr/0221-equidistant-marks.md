# ADR-0221 • Continue an axis through two equidistant points

## Context

The [common chord rule](0205-common-chord-normals.md) supplies a direction. A point P later placed on the line of centers can still generate an expensive derivation for PX = PY. This is immediate once both centers are known to be equidistant from X and Y.

## Decision

For distinct finite points X, Y, the locus of points at equal distances from X and Y is their perpendicular bisector. Look through the indexed lines at P. On a line containing P and two distinct additional marks O and R, require recorded witnesses of OX = OY and RX = RY. Require nonzero radii, PX and PY. Use the three incidences and both equality witnesses in the derivation. Search only the first `MAX_CIRCLE_POINTS` marks of each line. Never ask the same length search recursively for the premises.

## Consequences

This shortens a length consequence even if neither circle is drawn. A solver can still inspect both original equalities and the collinearity. [Tests](../../packages/discovery/test/axis-extension.test.ts) cover 48 rational drawings including reflections, all three missing premises, coincident marks, an unrelated factor and an off-axis point.

## Alternatives

One equidistant mark leaves the line undetermined. Promoting a reflection suggested by the coordinates would also lose the two required hypotheses.
