# ADR-0131 • Challenge every checked link under motion

## Context

The [independent examples](../../packages/discovery/test/branch-inputs.test.ts) had 200 local successes. A fresh local run found two changes out of 50 for a collinearity that depends on the sign of an angle in a rotation. A second run found one change out of 50 for an exact point identification. A glider leaves its clamped endpoint. Neither conclusion has an obvious branch in its statement.

## Decision

Extend [ADR-0110](0110-confirming-and-ranking-discovery.md). Apply its bounded individual and joint motion checks to every link that passes the current and local jobs, including links checked on inspection. Use the same input charts, hypotheses, slider sweep, yield points and caps. A false outcome with the stated hypotheses in effect vetoes the link. It cannot raise or otherwise change the reported tally.

## Consequences

Changing an implicit branch can invalidate collinearity, equality, a directed angle or any other kind of conclusion. Rejection also prevents that link from becoming a premise. This costs more for apparently simple statements. The motion checks are still finite. They can miss narrow regions or a change that requires moving more inputs together.

## Alternatives

Looking only for a selector in the definition misses both cases. Adding a list of tool names would need to anticipate every expression that encodes a choice of side, range or order. Increasing the random sample count alone can miss the same change.
