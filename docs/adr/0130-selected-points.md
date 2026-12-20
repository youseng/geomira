# ADR-0130. Enclosures for conditional positions

## Context

[ADR-0129](0129-require-a-resolved-interval-check.md) declines a numerical
finding if its second calculation is unavailable. Valid angle bisectors
sometimes had a component straddling zero. The product of two copies of
that interval can contain negative values, although a square cannot.
Several common condition tools could also place a point in the drawing
but could not enclose it independently.

## Decision

In the interval field take the absolute hull directly. In particular,
an interval spanning zero has lower absolute bound zero and upper bound
the greater absolute endpoint. Other fields keep their existing operations.

Enclose a saved relative position on an ordinary segment, ray or line
using its actual origin, direction and parameter bounds. On a full circle
the angle from the positive x-axis is 360° times the saved turn. Decline
unsupported components, focal ratio coordinates, arcs, gaps and uncertain
range comparisons.

For a finite nearest solution of an unfiltered supported condition, compute
the intersections again from the expressions for the host and the locus.

- The angle locus with unknown vertex X and fixed endpoints A,B is on
  circles with centres at the midpoint of AB shifted by ±½ cot(k) times
  the quarter-turn of B−A. When the vertex is fixed, use the lines
  through it with directions rotated by ±k.
- For 0° < k < 180°, the sign of the cross product of B−A with X−A
  selects the corresponding open arc or ray. Exclude endpoints using
  the same distance threshold as the condition solver.
- For other supported curves use the existing field formulas. Intersect
  full lines, project a centre onto a line, or use the foot of the radical
  axis for two circles. An uncertain chord discriminant gives no decision.
  Apply the actual host bounds after excluding invalid endpoints.
- Let a and b be squared distances to the ranking point and e the existing
  tie band. A candidate must beat every other one. This requires
  b−a−e² > 0 and (b−a−e²)² > 4ae², equivalent to √b > √a + e.
  It works even when the anchor equals one candidate.

When a comparison is uncertain, when curves coincide or a branch is
unsupported, decline the check. The floating construction, exact rungs,
local confirmation and motion challenges keep their previous roles.

## Consequences

A numerical link gets a further opportunity to be checked. The interval
decision can only veto it. The [position tests](../../packages/discovery/test/condition-precision.test.ts)
include reflected and translated shapes, both arcs and rays, tangencies,
ambiguous choices, displacements below display precision and invalid
inputs. The [interval tests](../../packages/num/test/interval-field.test.ts)
also compare the absolute hull on 240 intervals.

## Alternatives

Reusing the chosen floating branch would copy the rounding error under
investigation. Treating every interval containing zero as zero could make
a secant look tangent. Supporting every continuous component at once
would also require enclosures for focal coordinates and clipping.
