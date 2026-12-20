# Retained engine: reactivation gates

ADR-0093 enables marks and current-figure verdicts. [ADR-0111](adr/0111-public-discovery.md) enables the two searches and special-position previews. Local/global Test, counterexamples, the dedicated Claim tool and branch diagnosis remain internal. The finder uses local checks on its own candidates.

## Discovery result identity

[ADR-0106](adr/0106-discovery-result-identity.md) closes this gate. Finder,
position and branch-fix results belong to the construction, claims, assumptions
and originating request, including the test regime. Editing a claim or an
assumption makes prior results stale even if every object is shared. The
editor cancels pending searches and removes affected previews and highlights.
Style-only changes keep results fresh and carry through to opened positions.

The regressions are in `apps/web/test/discovery-runs.test.ts`,
`apps/web/test/discovery-actions.test.tsx` and
`apps/web/e2e/flows-discovery.spec.ts`. This change leaves release capabilities
to the separate public-interface decision.

## Current-figure evaluation

ADR-0093 moves current-figure verdicts to a dedicated worker and coalesces drag updates. Circular distinctness remains pairwise. The non-collinearity guard searches for a witness and short-circuits, with a strip-width bound for collinear input. The regression suite compares it with exhaustive triples around the tolerance boundaries and exercises 50, 150 and 300 points.

Three-second result notices appear near the focused command line or over the drawing and leave the canvas size unchanged. Mobile browser tests cover editing and dragging while results are visible. Desktop, mobile and offline builds also exercise multiple claims, undefined results and reopening.
