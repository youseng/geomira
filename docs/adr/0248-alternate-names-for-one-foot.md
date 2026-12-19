# ADR-0248 • Alternate names for a perpendicular foot

## Context

A projection can give a second name to the crossing of two lines. In a development drawing, projecting A onto XY, HY and HX produced three long explanations of the same circle incidence after H, X and Y had been shown collinear.

## Decision

Consider a proposed incidence of a perpendicular foot with a circle, and an earlier incidence on the **same circle**. Use one of two [short explanations](../../packages/discovery/src/projection-alias.ts).

1. The earlier point is the foot of the same source on a line containing both new base points. The two pairs of base points must each be distinct. Use the original collinearity or the recorded incidences on a common line.
2. The earlier point Z is the intersection of two lines through opposite ends X and Y of a diameter. Require Z distinct from X and Y. Since Z lies on the circle, the lines are perpendicular. Check that both base points are on one of them and the source of the projection lies on the other. The foot is Z.

Use an explicitly constructed diameter circle or require a reflection through the center together with membership of the reflected source in the circle. An arbitrary centrally symmetric pair does not identify a diameter. Read the original point definitions and carry through the earlier incidence and all collinearities used.

## Consequences

The [tests](../../packages/discovery/test/projection-alias.test.ts) exercise both choices of line and both kinds of diameter over rational inputs. They remove the collinearity and circle incidence separately, move a base point, place a crossing at an endpoint, collapse a base line and reflect an interior point. A projection can still have a long explanation when the earlier statement concerned a different circle.

## Alternatives

Merging feet by position would identify unrelated constructions. Matching the two lines merely by direction would also identify a projection onto a displaced parallel.
