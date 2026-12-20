# ADR-0266 • A diameter determines only the supporting circle

## Context

The independent reviewer found a missing range check in
[the projection shortcut](0264-foot-on-a-diameter-circle.md).
Reflect A = (−5, 0) in the center of the semicircle through
A, (0, 5) and (5, 0) to obtain B. Project B onto the line from A
to (5, −10). The foot (0, −5) lies on the lower half of the circle.
The claim checker correctly rejects membership of the upper arc.
The shortcut incorrectly supplied an explanation in either half.
For the valid half it could hide an additional range restriction.

## Decision

[Require a full circle](../../packages/discovery/src/projection-alias.ts)
using the existing range index before applying this shortcut. The
ordinary incidence rule can still use an exact range premise. Retain
the confirmation procedure, angle rows and thresholds.

## Consequences

[Regression tests](../../packages/discovery/test/diameter-foot.test.ts)
use both arcs, four projection lines, direct and extended normals and
full discovery on a free point of a constructed perpendicular. Without
a range premise the admitted projection remains visible. The rejected
one never enters the result.

Checking only whether the curve's kind is circle would lose the interval,
even when the diameter endpoints are both on the arc.
