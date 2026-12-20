# ADR-0260 • Group centrally symmetric conics

## Context

A drawing with five pairs of opposite points can produce ten separate
six-point conics. All ten have the same explanation. Showing every one
as an unexplained result crowds out the other relations in the drawing.

## Decision

After the usual confirmation, check a six-point conic for three disjoint
pairs with the same established midpoint. Keep the existing nondegeneracy
conditions of `conconic`, including six distinct points and no three on a
line. Require the actual three midpoint witnesses and any aliases used.
An accidental visual symmetry supplies no input.

Take the common midpoint as origin. Substituting one representative
of each pair into `ax² + bxy + cy² + d = 0` gives three homogeneous
linear conditions on four coefficients, so a nonzero solution exists.
The other representative has the same quadratic terms. A degenerate
conic with six distinct real points would be a pair of lines, forcing
at least three of the marks onto one line. Thus all six lie on a proper
conic. An additional pair can lie on a different conic.

Use the existing [rank-time pattern policy](0173-discoveries-in-length-classes.md).
The [matcher](../../packages/discovery/src/central-conic.ts) reads only
the bounded midpoint index and the checked six marks. It creates no new
candidate, numerical comparison, or search budget. Keep the verified
statements under **Configuration · Centrally symmetric conic**. Each has
its own evidence, dependencies and Add action. The benchmark still counts
each member individually.

## Consequences

[Seeded tests](../../packages/discovery/test/central-conic.test.ts) check
the rational claims and replays after affine changes and permutations,
and reject a free lookalike, a different center, a collapsed pair, three
collinear points and excess members. A full finder test checks four
different conics for four opposite pairs.

A rule that discarded the whole family would miss a useful configuration.
Numerically fitting the midpoint would treat a coincidence as a premise.
