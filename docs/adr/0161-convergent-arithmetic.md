# ADR-0161 • Resolution of converging expressions

## Context

[ADR-0158](0158-resolution-of-intermediate-values.md) guards small contributions, but a sequence can stay near 1 and lose a nonzero discrepancy. At v = sin(31°), replace v by (v + 1/v)/2 eight times. The new discrepancy from 1 is (v − 1)²/(2v), always positive. After the eighth step it is about 4.51 × 10⁻¹²⁷. The unguarded finder reported equal radii after this scaling on all 200 local trials. The error is shared by every sample.

## Decision

- Withhold calculations that combine **separated** magnitudes closer than the existing relative resolution, including additions where the result remains large. Apply this to the [discovery field](../../packages/discovery/src/precision.ts) so it also covers the midpoint of a point and its inverse. Reject a sine or cosine whose deviation from ±1 is resolved as nonzero but below the absolute budget.
- Apply a [size limit](../../packages/discovery/src/scalar-budget.ts) to the expanded inexact scalar calculation. A reference used twice contributes twice. Count one per arithmetic operation and the bit length of the larger of the absolute numerator and denominator for a literal in that arithmetic. Carry a named exact result as its checked fraction. A measured number costs at least one unit. Other geometric tools carry the largest input cost, keeping shared parts of a drawing affordable. Stop counting above the existing discovery guard budget of 128. Apply the same check to inline expressions.
- Only the affected calculation and its dependents become unavailable. Do not use an inconclusive result as evidence for or against a relation.

## Consequences

[Tests](../../packages/discovery/test/precision-convergence.test.ts) include reciprocal averaging, both sides of a trigonometric extremum, the corresponding geometric midpoint, expanded arithmetic, a cubic iteration tending to √2 without close operands, exact repetitions and a trigonometric identity. An independent subexpression remains available. The limit is deliberately conservative. It may discard legitimate long numerical computations. It bounds one source of cancellation and is not an algebraic separation bound for arbitrary geometry.

## Alternatives

More working bits only postpone eventual convergence. Comparing the operands alone misses the cubic recurrence x ↦ x(6 − x²)/4. Counting only the surface syntax misses repeated references to a previously calculated number.
