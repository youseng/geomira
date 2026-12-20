# ADR-0121 • Exact vector lengths on named and temporary objects

## Context

Translations and point reflections make additional equal segments. Their appearance as independent results obscures a useful equality in a different part of the figure. The independent affine variables in [ADR-0116](0116-affine-incidence.md) can already distinguish an exact identity from a coincidental alignment.

## Decision

Apply the bounded affine calculation in the knowledge snapshot to named objects and to the temporary objects used for inline expressions. Keep the incidence hypotheses and exact point recipes of ADR-0116.

For a positive rational k, check whether B − A = t(D − C) for a single rational t with |t| = k. Check all coefficients and require two nonzero directions with the same nonempty support. Each pair of endpoints must also be apart in the drawing. Substituting the actual points implies AB = k·CD. The converse need not hold. This uses one exact vector comparison after expanding definitions. Record the signed multiplier, including the case of opposite orientations.

Keep the shorter of a geometric and a vector derivation. A standard entry with a short direct geometric derivation is already accounted for. A named theorem such as the 2 to 1 centroid ratio may still be checked and listed in its fold when a formal vector expansion can recover it. Each such theorem consumes an ordinary local test. Exclude displayed keys from the hidden lists.

Two more exact one-step comparisons use [midpoint symmetry](../../packages/discovery/src/symmetry-witness.ts). When M is the midpoint of distinct X and Y and OM is perpendicular to XY, OX = OY. Require the midpoint, both joins and the perpendicular direction. When M bisects AX and BY with each pair apart, the half turn about M sends AB to XY. Require both midpoint witnesses. Both comparisons require proper target segments and unit scale. [Tests](../../packages/discovery/test/symmetry-witness.test.ts) check both orientations, reflected points, random rational positions and missing premises.

## Consequences

An equality can now be explained before building an equality class, leaving more of the confirmation budget for other findings. No distance is inferred from numeric coordinates alone. [Tests](../../packages/discovery/test/affine-lengths.test.ts) compare the identities to exact evaluation, reverse the arrows and reject invalid literals, zero directions and independent points at equal or nearly equal distances.

## Alternatives

Searching for matching floating-point lengths without a symbolic identity is useful only for proposing candidates. General products and quotients require their own positive-length hypotheses.
