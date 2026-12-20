# ADR-0128. Translated marks and directions of joins

## Context

A common extra point is the image of a foot or intersection under a
translation. An affine calculation on independent point symbols can miss
the fact that the mark lies on an existing carrier. A saved transformation
and a directly constructed image should supply the same displacement.

## Decision

For the map translating A to B and the declared image X to Y, include
(A,B) among its image pairs.
The actual corresponding vectors are

- Y−B = X−A, so the joins AX and BY have equal directions and lengths.
- Y−X = B−A, so the joins AB and XY have equal directions and lengths.

The first is a direct use of the existing similarity rule. The second is
available because the map explicitly declares a translation. A unit scale
and zero turn modulo 180° alone would also allow a half-turn.

Require distinct finite endpoints for each direction. A displayed
parallel claim still requires distinct lines. Retain the incident point
and direction witnesses when substituting a carrier. An unnamed finite
point in a registered subexpression can distinguish two points in a
line merge, under the same separation check as a named point. It cannot
create an incidence.

A direct similarity with a known zero line turn and a fixed point O
preserves every line through O. In particular O, X and the image of X
by a homothety are collinear even when the factor is an expression. This
use of the direction makes no assertion about its magnitude.

Merging a line through an anonymous point can change which carrier
represents the class. When asked about a full line, retain the route
from a recorded collinear triple and two distinct finite anchors
already known on that line. Its cost is one plus those three premises.
[The retrieval test](../../packages/discovery/test/carrier-cost.test.ts)
checks 48 homotheties, including both the ray and the segment from the
same endpoints where the incidence does not transfer. The shortcut
never applies to a clipped range.

## Consequences

The existing pair and map row budgets still apply. The [tests](../../packages/discovery/test/translation-directions.test.ts)
check exact incidences for 48 translations of a projection, 24 measured
homotheties, 24 saved translations and adverse placements. Current drawing
alignment, a quarter-turn, a half-turn and a collapsed join cannot supply
a missing displacement.

## Alternatives

A coordinate match could hide an accidental parallelism. Replacing the
map by a literal vector would lose the dependencies on A and B when
either endpoint moves.
