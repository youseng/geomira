# ADR-0158 • Resolution of intermediate values in discovery

## Context

A narrow final enclosure in [ADR-0129](0129-require-a-resolved-interval-check.md) can still contain zero after a nonzero term rounds away. For example, adding the fourth power of the sine of 10⁻²⁵ degrees to 1 changes a homothety. The double calculation and all 200 local trials reported coincident points. Even the outward-rounded enclosure of the difference contains zero.

## Decision

Use the existing discovery resolution budget throughout the independent evaluation. Withhold calculations that reduce a separated nonzero term below that budget. For multiplication and division use the signs before rounding to detect a nonzero result that rounds across zero. Check relative resolution before adding or subtracting terms with very different magnitudes. Apply the absolute check to elementary functions too. If an argument is indistinguishable at this resolution from a multiple of 90 degrees, a sine or cosine can lose a correction quadratic in the discrepancy. Accept an exact singleton at the multiple, and withhold the unresolved case.

Apply this policy only to the discovery field. A failed computation withholds the expression and its dependents. A failure cannot supply an equality, a negative verdict or an additional premise.

## Consequences

[Regressions](../../packages/discovery/test/interval-loss.test.ts) exercise both signs, repeated squaring, division, 48 nested sines, small corrections near extrema, a radius class, true zeros and an independent construction. Very small or poorly scaled real identities may go unreported. The filter rejects known ways of losing resolution. A surviving interval that contains zero still cannot certify an identity.

## Alternatives

Increasing the fixed number of bits postpones the same failure. Requiring an exact singleton for every residual would remove identities involving recurring fractions, radicals and trigonometric calculations.
