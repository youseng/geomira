# ADR-0159 • Which cross ratios a projective map preserves

## Context

The [point predicates](../../packages/claims/src/kinds-projective.ts) use the real value of a complex cross ratio. The four points can be collinear or concyclic. The old projective transport admitted either case. With the square in the order (1,1), (−1,−1), (1,−1), (−1,1), stretching the first coordinate by k gives another cyclic quadruple but changes −1 to −1/k².

## Decision

For a projective transformation, require an explicit collinearity witness on the four preimages before transporting a point cross ratio or a harmonic relation. Both the boolean query and the derivation builder use the same guard. Include the collinearity derivation in the route. On a line, an invertible projectivity acts by a linear fractional transformation, preserving the ratio, including the constructed case with one point at infinity.

The cross ratio of a pencil remains available under projective transformations. Inversion and Möbius transport of point ratios retain the circular case, since conjugation preserves the real value. No inference that a whole circle is mapped onto a particular circle follows from four image points.

## Consequences

[Tests](../../packages/discovery/test/projective-ratios.test.ts) use 42 stretches of a square, 24 collinear cases with and without an explicit line premise, a harmonic conjugate at infinity and a projective involution. In the last case the finder previously hid a true harmonic statement behind another using an invalid implication. Both keep their own results when the needed premise is absent.

## Alternatives

Only checking that the four image points lie on one circle fails on the rectangle. Refusing every point ratio would lose valid harmonic divisions along lines.
