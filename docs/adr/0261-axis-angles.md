# ADR-0261 • Reflection across the line of centers

## Context

After an alignment with two circle centers becomes visible, the solver
can reflect the common chord. The old [normal rule](0205-common-chord-normals.md)
could leave several of the resulting angle equations unexplained.

## Decision

Let P and Q be distinct common points of two circles with distinct
centers A and B. Both centers are equidistant from P and Q. Their line
is the perpendicular bisector. For each established point X on that line,
the reflection fixes X and exchanges P with Q. Hence
`d(XP) + d(XQ) − 2d(PQ) ≡ 0 (mod 180°)`. Swapping P and Q or taking a
different order on the axis preserves the equation.

[Extend the chord index](../../packages/discovery/src/angle-closure.ts)
with this row. Reuse the same bound on marks per carrier as for chords.
Require the two incidences on each circle, both centers, the axis,
all line substitutions and the incidence of X. Keep the usual checks
on distinct points and omit coincident direction variables for the arms.
Do not add a length candidate, divide a congruence or guess a symmetry
from a picture.

## Consequences

An intervening displayed collinearity remains a parent of the angle
derivation. [Tests](../../packages/discovery/test/chord-reflection.test.ts)
use exact rational drawings with separate supplied premises, the two
orders of circle intersection, missing premises, coincident centers
and a collapsed chord. Only already witnessed chords and axes add work.

An alternative would require an explicit reflection tool or a displayed
equal-length claim. Neither construction is needed on this axis.
