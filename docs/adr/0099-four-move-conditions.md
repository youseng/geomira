# ADR-0099 · Up to four conditions in Move such that

## Context

A free point has two coordinates, yet a problem can specify more than two measurements. In IMO 2026 P2 the construction of L already gives one of three angle equalities. A user may still want to enter all three and check them together. On a dense figure, a plotted locus can look like a constructed line.

## Decision

Extend [ADR-0090](0090-move-such-that.md) to accept one through four conditions. The form starts with one row. **Add condition** appends a row, **×** removes one, and **Edit conditions** returns to the entries. The command bar accepts the same conditions joined with `and`. The `@geomira/editor/move-such-that` module exports `MAX_MOVE_CONDITIONS` and `MOVE_DECIMALS` so the form and solver share the same limits. The editor surface test lists the two additional names for this subpath.

For three or four measurements, reduce the linearized least-squares problem to two rows using Givens rotations. This retains contributions from every measurement even when the first two are dependent. Keep the direct solve for two rows and the minimum-norm step for parallel rows. Accept a step only if the full residual norm decreases. A candidate must pass the existing `MOVE_RESIDUAL` check on each measurement, including after the document rebuild. If transforming from the viewport introduces roundoff, try the displayed coordinates only within machine roundoff and the visible box. Keep the rounded result only if all sampled residuals are exactly zero there.

Fade the figure with a temporary overlay. Match each condition to a curve by colour and stroke pattern. Join adjacent rendered samples so that dashes continue across cell boundaries. When every defined sample in a cell satisfies a condition within tolerance, suppress its contour there. This avoids drawing a grid of roundoff errors. A condition satisfied throughout a cell can still participate in the search for shared crossings. The overlay and legend have no effect on saved geometry, styles or exports.

## Consequences

A solution must satisfy all conditions numerically. Inconsistent measurements can leave the user with visible curves and no snap target. A missing curve can also mean a condition holds throughout the sampled region, is undefined, touches a locus without a sign change or has no crossing in view. The visible search remains bounded. A snapped point stays free.

## Alternatives

Solving just the first two equations can miss an isolated solution when those equations agree along a curve. Normal equations square the condition number and can lose shallow intersections. Colour alone is hard to distinguish on figures that already use the same palette.
