# ADR-0190 • Check a special position at the scale of the moved drawing

## Context

During independent review, moving B from (−3, 0) to (−4, 0) enlarged the drawing enough to invalidate a circle of radius 0.00000085. The solver offered the position because it evaluated the circle in the original context. A short line failed for the same reason when a free point moved from 9 to 13.

## Decision

Before accepting a [rounded position](../../packages/discovery/src/position.ts), obtain the evaluation context from its own document. An invalid context counts as degenerate. Compare the new values with the original object's availability and retain all the existing hypothesis and infinity checks.

## Consequences

Both [small-object controls](../../packages/discovery/test/position-validity.test.ts) now reject the invalid move and exercise the degenerate count. The original screen is unchanged. The additional scale calculation runs only on proposed positions.

## Alternatives

Rechecking only the target would miss unrelated objects in the same document. Enlarging the tolerance would change the figure when the user opens it.
