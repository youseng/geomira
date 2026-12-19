# ADR-0222 • Distinguish perpendicular directions from parallel ones

## Context

The directed angle lattice works modulo 180°. For two angle bisectors it can give twice the difference of their directions as zero. Dividing this congruence by two loses a possible direction. A search that ignores the congruence can still show the right angle and then a second card describing the same right angle as a sum.

## Decision

Keep integer lattice membership unchanged. Use its doubled result only with independent evidence that leaves one possibility.

- For two lines, twice the difference of directions is zero modulo 180° if and only if they are parallel or perpendicular. Require [marks](../../packages/discovery/src/crossing-normal.ts) on each line, a point in common, an incidence witness for each mark and a reliable nonzero orientation at the crossing. This excludes parallel and coincident lines. Use the existing limit for the number of marks, and keep the orientation in the derivation.
- For two ordinary angles, [the existing order check](../../packages/discovery/src/angles.ts) places a sum strictly in (0°, 180°) or (180°, 360°), and a difference strictly in (−180°, 0°) or (0°, 180°) when the requested value is an odd multiple of 90°. Only one multiple of 90° is in each open interval. Require an integer combination for twice the sum or difference and include the order, orientations and direction substitutions.

Neither shortcut supplies a divided row to the lattice. Compare costs with the direct route. No new tolerance or sign convention is introduced.

## Consequences

[Controls](../../packages/discovery/test/bisector-crossing.test.ts) check both orientations over 48 seeded crossings, the missing bisector hypotheses, a pair of coincident lines and both valid and wrong choices of all four ordinary angle branches in 36 drawings. Other directions still require their original integer combinations.

## Alternatives

Treating the doubled equation as an ordinary linear equality could hide a false perpendicular or exchange a sum with its supplement.
