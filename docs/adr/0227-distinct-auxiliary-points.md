# ADR-0227 • Distinguish a second point from an existing one

## Context

Independent review of [transfer of tangency](0226-transfer-of-tangency.md) found two circles tangent at the original contact P. The alleged second mark Q returned by `other` equals P over the rationals. Even the correct tangency test on the output circles cannot distinguish a new contact from the old one. A numerical displacement of about 2 × 10⁻⁸ drawing units was enough to produce a false explanation.

A distant translation followed by its inverse can similarly make an existing endpoint seem absent. With a factor of ten billion the displacement can exceed the full band of the drawing.

## Decision

When a search [requires an unmarked point](../../packages/discovery/src/auxiliary-circles.ts), retain the expression and its fast position in a weak map for this job. After the nearby screen, visit those expressions throughout the proposed claim, including the arguments of a circle or transformation. This check runs before including a candidate in ranking or a standard group.

Use the [independent drawing](../../packages/discovery/src/closure-defined.ts) to check the position of the candidate. For each named point with a reliable position, require separation by the full length band on at least one axis. Errors of at most a sixteenth of the band in each coordinate cannot account for that gap. When the named position fails that accuracy check, require the independent calculation to exclude equality. Withhold the proposal on uncertainty. A search explicitly trying to identify a named point may still use the equal expression.

## Consequences

The [double-root case](../../packages/discovery/test/contact-transfer.test.ts) is checked at three scales. Independent translated marks cover [two secants](../../packages/discovery/test/paired-secants.test.ts), [a cut on a mirror](../../packages/discovery/test/reflected-section.test.ts) and [an endpoint of a displacement](../../packages/discovery/test/displaced-edges.test.ts). Each test verifies the coincidence over the rationals. A point with an unresolved definition can cost the search an auxiliary proposal.

## Alternatives

A larger distance threshold alone still misses cancellations. Independently evaluating every tentative expression before screening would also spend time on the many candidates with no apparent geometric relation.
