# ADR-0263 • A radical axis identified by a new collinearity

## Context

The finder can discover a line through a point P, a common point of two
circles and their second intersection. The equivalent equal-power
statement may be much easier to use, especially if that intersection
is unnamed. The [common chord rule](../../packages/discovery/src/inline-rules.ts)
used to leave this interpretation only in the hidden list.

## Decision

Two circles with a defined radical axis passing through distinct X and Y
have the common chord XY as their radical axis. If P lies on XY, it has
equal power to the two circles. [Retain](../../packages/discovery/src/rank.ts)
the separately checked incidence under **Configuration · Radical axis**
when a displayed collinearity supplies a premise of that specific chord
derivation. Keep the original dependencies. Require all parents to be
displayed outside a configuration group. Omit points already known to lie
on either circle. The ordinary local check still requires a defined axis.

## Consequences

The line stays visible. The equal-power statement can be added without
naming a second intersection. [Tests](../../packages/discovery/test/discovered-axis.test.ts)
check the rank and exact incidence with 48 changes of coordinates and circle
order, both common endpoints, a constructed chord and missing alignment.
No change to matching, search budget or numeric checks is needed.

Putting both descriptions in the main list would repeat the same finding.
Labelling every incidence with a radical axis would suggest a derivation
even if the common chord is unknown.
