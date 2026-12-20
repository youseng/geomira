# ADR-0237 • Check point identities and triangle configurations during the long scan

## Context

On the bundled nine-point example, even after removing the named circle and every claim, the complete search recognized the nine points. A public browser could spend its 20 seconds on angular screening before looking for the configuration. The early results contained a collection of checked links awaiting comparison. A solver could not see the nine-point circle among the standard groups.

## Decision

Amend [ADR-0052](0052-what-is-special-budget-fairness.md) decisions 4 and 5 for the second round of a search. Preserve the first look at each kind, its first grouping and its share of local tests. Once the long scan begins, alternate its bounded chunks with the point and triangle checks of the second round. The [scheduler](../../packages/discovery/src/interleave.ts) yields after each chunk. Once one job finishes, the other uses the remaining steps. A stop or cancellation reaches both active jobs before either can take another step.

Only the original drawing, its construction closure and explicitly confirmed identities supply the triangle matcher. A known key can reuse a completed check of the whole statement. The general configurations still wait for the second grouping so they have the additional Miquel bases. Both matchers share the set of statements already considered, the display allowance and the remaining number of checks. Confirmation numbers continue from the first round. Special positions, sample counts, time limits and search caps are unchanged.

A stop returns completed checks, including completed identifications and configuration entries, with the actual screening counts. Keep the last complete ordinary grouping. [Incomplete comparisons](0234-interrupted-ranking.md) retain their own disclosure. Cancellation returns no results.

## Consequences

The [nine-point regression](../../packages/discovery/test/early-configurations.test.ts) stops in the angular scan. Before the change the checked circle lacked its attribution. The regression also interrupts configuration matching, cancels both jobs and completes an uninterrupted run. The [scheduling tests](../../packages/discovery/test/interleave.test.ts) interrupt every yield in both orders of completion, including when a job is empty.

The timing of a stop can change which results are available. An ordinary scan can cover fewer tuples in a limited time because some of that time now goes to standard configurations.

## Alternatives

Moving the whole long scan after all configuration checks could starve ordinary candidates. Raising the browser timeout would give a solver a longer wait and leave the same ordering issue on slower devices.
