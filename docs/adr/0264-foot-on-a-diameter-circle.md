# ADR-0264 • A projection on a diameter circle

## Context

An auxiliary foot can describe a familiar right angle again. Substituting
several point, line and circle aliases into this description sometimes
leaves two expensive versions of the same crossing in the results.

## Decision

Let X and Y be distinct endpoints of a known diameter and let the
projection line contain Y. For P = X, the foot of P on the line lies on
the circle. For P different from X, require XP perpendicular to the
projection line. Then the projection of P also equals that of X. At a
foot distinct from both ends the angle subtending XY is right. A foot
at either endpoint already belongs to the circle.

Use the [existing witness](../../packages/discovery/src/projection-alias.ts)
for a diameter construction or for reflection of a demonstrated circle
point in its center. Check the carrier of Y and use the signed integer
angle combination for the perpendicular, with each direction substitution.
Compare that route with [the existing crossing rule](0248-alternate-names-for-one-foot.md).
Inspect only an explicit definition and the existing list of named
definitions. This adds no candidates.

## Consequences

[Tests](../../packages/discovery/test/diameter-foot.test.ts) use exact
projections with 48 changes of coordinates, both projection lines, both
diameter representations and missing or incorrect perpendiculars.
The displayed perpendicular remains a recorded premise if used.

Guessing a diameter from coordinates would admit an interior reflection
pair. Using only the numeric angle would also miss dependencies.
