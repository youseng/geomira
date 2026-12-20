# ADR-0262 • Resolving a pair of doubled angles

## Context

If two ordinary angles are equal and each is bisected, the acute halves
are equal. The directed angle lattice may know only that twice their
difference is zero modulo 180°. Dividing by two in this lattice would
also identify a bisector with the perpendicular one.

## Decision

Extend [the order check](0222-right-angles-from-order.md) to a directed
equality, an ordinary equality and an ordinary sum of 180°. Use it only
when no direct combination is available. The requested difference or sum
is δ. An integer combination for 2δ ≡ 0 (mod 180°) limits δ to multiples
of 90°. An independent check that cos δ is nonzero excludes the odd ones.
Ordinary angles here lie strictly between 0° and 180°. Their difference
can only be 0° and their sum can only be 180°. A directed difference
is taken modulo 180°.

Use the same [oriented rays](../../packages/discovery/src/angles.ts)
for the two terms. For a directed difference, compute the dot product
of their (cos, sin) pairs, retaining the signs of both determinants.
For ordinary angles use absolute sines, subtracting the sine product for
a sum. A normalized coordinate has the same uncertainty in either
component under a quarter turn. The variation of each product of two
components in [−1, 1] is at most the sum of their uncertainties. Allow
both products and enforce the existing dimensionless band. Reject
undefined or ambiguous orientations and nonfinite results.

[Screening and explanations](../../packages/discovery/src/angle-lattice.ts)
use the same test. Keep all original integer coefficients, direction
substitutions, orientation guards and the cosine condition in the trace.
Do not insert a halved equation. This adds at most one membership check
for each of these angle queries.

## Consequences

[Tests](../../packages/discovery/test/doubled-angles.test.ts) exercise
three adjacent bisectors, both senses of rotation, opposite rays, the
alternative perpendicular bisector, missing premises and nested incenters.
No change to recognition or to the cost threshold is required.

An alternative would match just the angle bisector tool calls. That
would miss angles known through incidences and displayed facts.
