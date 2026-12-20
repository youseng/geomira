# ADR-0243 • Internal bisectors when only the supporting line uses a reflection

## Context

A ray can be constructed by joining a vertex to an unnamed reflected point, then selecting a different point on that line. Equal lengths do not follow, but the internal angle bisector can still be known.

## Decision

Require a reflection fixing a full line, two distinct marks O and P fixed by it, and a pair of reflected point marks on the supporting lines OX and OY. A mark may be an expression. A reflection fixing O preserves distance from O, so at least one of the two reflected points must be resolved and separated from O. Require an actual image correspondence and incidences on both lines.

The supporting lines are mirrored. For the proper angle XOY, require the orientations of XOP and POY to agree as in [ADR-0242](0242-bisectors-of-halves.md). Then OP is the internal bisector. An external bisector or an unresolved sign supplies no shortcut. The [witness](../../packages/discovery/src/reflected-arms.ts) carries the fixed-point, orientation and line information into the inspection list.

## Consequences

The [checks](../../packages/discovery/test/bisect-halves.test.ts) cover 40 seeded reflected rays with named and inline images, 40 reversed rays, a different axis and a degenerate angle. Without the rule a confirmed internal bisector through a second circle intersection could remain unexplained.

## Alternatives

Equating rays on the strength of collinearity alone would incorrectly substitute an external bisector after reversing exactly one ray.
