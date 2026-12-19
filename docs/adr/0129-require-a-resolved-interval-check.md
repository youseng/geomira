# ADR-0129 • Withhold unresolved comparisons in discovery

## Context

The second independent mathematical review found cases that survived [ADR-0124](0124-interval-screen.md). A conditional point or a straight angle can lack a higher-precision evaluation. Its ordinary residual can vanish after translation or normalization. Rounding a literal can also absorb a difference a hundred decimal places out. A reciprocal with large denominator can give a very wide enclosure of an isogonal conjugate.

## Decision

Replace the fallback in ADR-0124. Keep the ordinary check, local job and [motion checks](0131-motion-for-every-checked-link.md). Require an additional resolved interval check on every presented relation. Withhold findings when the higher-precision evaluation is unavailable, undefined or inconclusive. The ordinary normalized residual alone cannot replace that evaluation. This also applies to identifications, links displayed inside classes and inspected consequences.

- For discovery limit the absolute numerator and the denominator of each embedded fraction to 2¹²⁸. Distinct fractions within these limits differ by at least 2⁻²⁵⁶, leaving 64 further fractional bits in the field. Re-embed calculated rational arithmetic exactly where it is available. An excessively large intermediate fraction makes only its dependents unavailable.
- Require at least 128 bits of absolute resolution on the geometry arguments, equality residuals and order comparisons. Use the new `DISCOVERY_GUARD_BITS` in the numerical package's tolerance module. This is a limit on uncertainty. It can never admit a nonzero discrepancy. The [export test](../../packages/num/test/exports.test.ts) records the additional name.
- In the interval evaluation of the isogonal conjugate, symmedian and symmedian point, divide the final vector components by the sum of weights directly. Multiplying by a fixed-point reciprocal can lose precision when the sum is large. The ordinary, rational and modular calculations keep their order of operations.
- Keep the failures distinct in the diagnostics. An excluded value is a disagreement. A calculator limitation is inconclusive. Neither supplies a new premise or a positive check.

## Consequences

The [regressions](../../packages/discovery/test/precision-boundaries.test.ts) include tiny supplied and calculated offsets, far translations, condition members, both sides of tangency, a nearly correct midpoint and a rotated median at different scales. The exact isogonal identity remains resolvable up to a scale of 10²⁰ in these checks. Other large or ill-conditioned inputs can lose real findings, as can constructions with no supported interval calculation. A narrow interval containing zero and finite trials remain empirical evidence. They cannot guarantee an identity.

## Alternatives

Shrinking the ordinary tolerance cannot repair rounding to the same double. Increasing the working precision alone moves the boundary and still leaves unsupported formulas. Accepting the approximate fallback for these cases reproduced false facts in the independent review.
