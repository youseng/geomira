# ADR-0160 • Point separation and orientation in discovery

## Context

Directed angle calculations convert an ordinary angle using its orientation on the current drawing. A large translation can reverse that orientation in floating point. The same error can occur entirely inside a subexpression with small final coordinates. An intersection calculated on almost parallel lines can move away from its true position by more than the length band, even on a drawing of ordinary size. Two names for a single point then suffice to merge different lines, generating invalid midpoint and ratio deductions.

## Decision

Use the [independent interval calculation](0158-resolution-of-intermediate-values.md) to veto positions in the traced closure before choosing signs or asserting separation. Require a resolved enclosure within one sixteenth of the existing length band in each coordinate. Compare the scaled double with both integer endpoints before rounding. Keep the same checked table across prefixes on one document, registry and set of input values. Anonymous subterms are checked on demand. The temporary intersection of a concurrence has to agree with an independent calculation on its two unbounded carriers. The determinant of two directions used to identify intersections must exclude zero.

Require the absolute cross product of the two arms of an ordinary angle to exceed both the length band times the longer arm and the dimensionless band times the product of their lengths. For length band b, each vector has error at most √2·b/8 before ordinary rounding. The error contribution to the determinant is bounded by √2·b/8 times the sum of arm lengths plus b²/32. Both arms exceed b when the test passes. This leaves margin for ordinary roundoff, including when one arm is much longer than the other. Also include the inverse lengths of the arms when choosing the half-turn of an angle sum or difference. Normalizing a vector can change its direction vector by at most twice the error divided by its original length.

These are vetoes on using a value as a witness. No measured equality, incidence or angle becomes a premise. Keep the current untraced editor closure separate.

The denominator of the permitted fraction is `DISCOVERY_COORDINATE_DIVISOR` in [the tolerance module](../../packages/num/src/tolerance.ts). Keep the power-of-two scaling before the division. The [exports inventory](../../packages/num/test/exports.test.ts) checks this additional name.

## Consequences

[Regressions](../../packages/discovery/test/angle-orientation.test.ts) include opposite rays after translation and reflection, cancellation inside an inline expression, named and anonymous intersections, a temporary concurrence, narrow crossings that supplied false midpoint and secant hypotheses, and 50 exact positive and negative angle transfers. A construction without a reliable enclosure may have fewer derivations. The ordinary local job and the independent checks of displayed facts still apply.

## Alternatives

A cutoff on coordinate magnitude misses both cancellation and the small drawing with nearly parallel lines. Requiring only a nonzero determinant misses two names for the same crossing. Dropping all orientation rules would expose immediate cyclic angle consequences.
