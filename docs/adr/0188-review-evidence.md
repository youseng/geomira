# ADR-0188 • Evidence for releasing discovery

## Context

An identity can hold in a large sample and fail under an arbitrarily small change of branch. A correct relation can also receive a false explanation. A solver can reasonably call a true, correctly explained relation trivial. No single percentage measures all three problems.

## Decision

Keep the [retrieval benchmark](../benchmarks/discovery-metrics.md) fixed. Run separate checks for displayed statements, premises used to hide or fold statements, special positions and what a solver sees. Preserve the original [blind ratings](../benchmarks/discovery-panel.md) alongside the [follow-up checks](../benchmarks/discovery-review.md). Keep solution selection separate from rating and presentation as in [ADR-0212](0212-independent-panel-ratings.md). A reported false statement blocks release regardless of how well the finder ranks goals.

Record a focused regression when a synthetic case exposes a failure. Show how to reproduce each remaining issue and distinguish the local tester, the finder and the current drawing. Use only synthetic and development drawings for new rules. Keep the complete list of frozen-test changes and actual verification counts in [STATUS](../STATUS.md).

## Consequences

The review includes counterexamples against earlier revisions. Each points to a test of the corrected behavior. Numerical agreement in the sampled drawings is evidence for a finding within those limits. In particular, an unresolved calculation can prevent a useful result from appearing. Selecting one intermediate step per example measures agreement with one route, and another valid solution can use different steps.

## Alternatives

Removing unstable goals from the denominator would obscure how often a student actually finds the requested statement. Treating a simulated rating as a derivation would allow the app to hide a relation without any mathematical justification.
