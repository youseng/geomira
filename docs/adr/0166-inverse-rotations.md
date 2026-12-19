# ADR-0166 • Inverse rotations and equilateral configurations

## Context

A common construction rotates a line, chooses a point on it and rotates
the point back through the opposite angle. The finder exposed that
incidence as an unexplained alignment. A sixth of a turn also gave
two apparent length discoveries, one for each endpoint of the chord.

## Decision

Identify a rotation by its constructor, its center, and a literal
rational angle in degrees. A named rotation and an embedded occurrence
of its identical construction key can share the same map record.
For a pair of turns around the same known center with angles summing
to zero modulo 360°, apply the equivalence

    P is on R(k)  ⇔  R⁻¹(P) is on k.

Use finite, independently checked positions. Read the point incidence
from the closure, including previous identifications, and record both
maps and the match of the centers. Limit the point pairs considered
per turn to the existing map bound. This rule applies to line and
circle carriers. It says nothing about order along a line segment or
arc.

If Y is X rotated about O by ±60° modulo 360° and OXY is proper, XY
equals both OX and OY. Indeed the squared chord is twice the squared
radius times one minus the cosine of the angle. Propose both equalities
as an **Equilateral triangle** configuration. Each proposal uses the
ordinary screen, test and library budgets. The two length claims become
premises only through a displayed entry.

## Consequences

The [rotation tests](../../packages/discovery/test/rotation-incidence.test.ts)
cover seeded inverse incidences, exact quarter turns, earlier displayed
parents, 60 sixth-turn triangles, alternate map spellings, wrong centers,
different turns, collapsed vertices and a range exclusion. The
[conic anchor](../../packages/discovery/test/conic-anchors.test.ts)
and [two-triangle](../../packages/discovery/test/ratio-aa.test.ts)
regressions continue to check the underlying construction closure.

## Alternatives

A congruence between unoriented directions cannot distinguish turns of
−60° and 120°. The latter gives a squared chord three times the squared
radius. Adding every sixth-turn equality directly to construction
closure hid a useful configuration and failed the two regressions above.
