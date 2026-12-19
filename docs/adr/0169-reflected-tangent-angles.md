# ADR-0169 • Bisectors after reflecting a tangent

## Context

[ADR-0125](0125-tangencies-and-stated-conditions.md) can explain the tangency of a
reflected line in response to a direct query. A separate query can
still present the ordinary bisector through its intersection with
another tangent as a new finding.

## Decision

Run one bounded pass over the original directed-angle equations and
line incidences. For a circle with center O and known tangents l and n,
consider a third line m with a recorded point P common to l and m and
apart from O. Require an integer combination witnessing

    2 dir(OP) = dir(l) + dir(m)   (mod 180°).

Reflection about OP maps l onto m and preserves the circle. Hence m
is tangent. Let Q be a recorded finite intersection of m and n. From
two distinct tangents at Q we obtain

    2 dir(OQ) = dir(m) + dir(n)   (mod 180°).

Use the same distinct-direction witnesses as the direct rule.
Both equations allow an external bisector. Neither asserts a position
on a ray or segment. Record the actual center, memberships, tangent
premises, direction substitutions and original angle combination.

Collect all witnesses before inserting any new rows. No second wave
of reflections uses these conclusions. Look at up to 30 known tangents
per circle and up to 900 line pairs per round across all circles.
Both bounds are visible. Return control after each 16 candidate pairs.

## Consequences

[Tests](../../packages/discovery/test/reflected-bisectors.test.ts) use
48 rational figures, with tilted lines and both orientations. They check
all three premises and the conclusion over the rationals, remove each
hypothesis in turn and test a wrong center and a line missing contact.
A pair beyond the bounds can still leave an angle unexplained.

## Alternatives

Measuring approximate distances from the center cannot justify a
tangency. Expanding until no new tangent is implied would introduce
an unbounded number of extra searches into a single ranking rebuild.
