# Retained engine: reactivation gates

ADR-0093 enables marks and current-figure verdicts. Multi-figure testing and discovery remain internal under ADR-0065 and ADR-0073.

## Discovery result identity — unresolved

`apps/web/src/discovery-runs.ts:sameFigure` compares object definitions and
returns early for a shared object array, ignoring changed claims/assumptions.
Its existing `discovery-runs.test.ts` explicitly documents claims as immaterial.
Reproduce by keeping construction objects unchanged and changing an `assume`
statement: prior results can still be considered fresh. Public builds cannot run
these searches. Before reactivation, bind find/hunt/branch-fix results, proposed
edits, viewed figures and late callbacks to relevant construction, assumptions,
claim identity and test regime. Test assumption-only and claim-only edits through
DiscoveryRuns and its presentation/actions; retain harmless style-only behavior.
Do not solve this by re-enabling a public experimental setting.

## Current-figure evaluation

ADR-0093 moves current-figure verdicts to a dedicated worker and coalesces drag updates. Circular distinctness remains pairwise. The non-collinearity guard searches for a witness and short-circuits, with a strip-width bound for collinear input. The regression suite compares it with exhaustive triples around the tolerance boundaries and exercises 50, 150 and 300 points.

Three-second result notices appear near the focused command line or over the drawing and leave the canvas size unchanged. Mobile browser tests cover editing and dragging while results are visible. Desktop, mobile and offline builds also exercise multiple claims, undefined results and reopening.
