# ADR-0126 • Shared coordinates for numerical drawings and interval checks

## Context

A homothety factor of 1.00000000000000001 rounds to 1 in a double. If the point being displaced is X(7) or X(110), a double-only calculation can identify the image with the original center. For X(110) it can even report membership of the circumcircle. A smaller tolerance on the numerical residual cannot detect a rounded displacement of zero.

## Decision

Extend [ADR-0088](0088-kimberling-centers.md) for the [interval veto](0124-interval-screen.md) only. Use a single catalog of trilinears, including reciprocals, complements, anticomplements and antipodes. Supply the scalar operations as arguments so the ordinary evaluator keeps its floating-point operations, tie handling, finite checks and power evaluation order. Preserve the exact field behavior over the rationals and finite fields.

For a noncollinear triangle use positive lengths, an absolute doubled area and the usual dot and half-angle formulas. Normalize by a common side length before computing homogeneous weights. A rounded comparison can choose the scale without changing any coordinate ratio. In the interval calculation do not snap right angles or side ties. Keep fractional trilinears as numerator and denominator pairs until conversion to barycentrics. For weights a, b, c enclose the affine point A + (b(B−A) + c(C−A))/(a+b+c). A sum enclosing zero, an unresolved radical, an uncertain orientation, a singular formula or a range error makes the check unavailable. The drawing evaluator still distinguishes ideal points and singularities.

## Consequences

The [reference suite](../../packages/kernel/test/kimberling.test.ts) still checks all 200 centers. In an additional comparison, both numerical implementations returned identical serialized weights for 78,570 index and triangle combinations. [Interval tests](../../packages/kernel/test/kimberling-interval.test.ts) check a scalene triangle and its mirror, 300 seeded permutations and reflections, and the rational coordinates of the Gergonne point on 100 scaled right triangles. [Finder regressions](../../scripts/discovery-benchmark/near-coincidences.test.ts) require both displaced points to fail and their unshifted counterparts to be recognized.

The extra evaluation runs only when checking a proposed finding or reading a figure containing the construction during discovery. The browser, exact oracle and exported document keep their existing semantics.

## Alternatives

Separate catalogs could drift. Reconstructing a center from its rounded coordinates would propagate the original uncertainty into the check. Rejecting every numerical identification would discard the less familiar centers solvers want to see.
