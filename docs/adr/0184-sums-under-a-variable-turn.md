# ADR-0184 • Displacements under a variable turn

## Context

Two sides assembled by translations can have equal length by construction. The correspondence is easy to miss when a point on one side is rotated forward through a variable angle and another point on the other side is rotated backward. Equating two different sliders with the same current value would conceal a genuine discovery.

## Decision

Treat one named angle as an indeterminate unit rotation T in the plane. [Represent](../../packages/discovery/src/rotated-sums.ts) a finite point by a sum of terms of the form n Tᵏ X, with exact integer n, integer k and X the position vector of a point. Translation by AB adds B − A. Rotation around O replaces X by O + T(X − O), using T⁻¹ for the syntactic negative of the same angle. Treat other points as separate symbols. Decline mixed parameters and expansions exceeding 64 input occurrences.

Subtract endpoint sums for the two displacements. After sorting by point key and exponent, test whether the coefficients agree up to a common sign and all exponents differ by the same integer. This is an isometry and preserves length. Matching both arms of an angle requires the very same shift and sign. The conclusion costs one vector identity, with all the generating maps and positions retained as premises. Ordinary degeneracy checks apply before [using this route](../../packages/discovery/src/derive.ts).

## Consequences

No numerical angle, point name or problem statement supplies an equality. [Checks](../../packages/discovery/test/rotated-sums.test.ts) cover 48 drawings, positive and negative turns, nested translations, lengths, both angle conventions, independent local perturbations, sign changes, distinct sliders, a collapsed arm and wrong substitutions.

## Alternatives

A formal calculation using a fixed angle would exclude a continuously variable parameter. A shared center on its own gives no correspondence between rotations.
