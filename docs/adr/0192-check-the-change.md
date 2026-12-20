# ADR-0192 • Confirm a change on both drawings

## Context

Independent review found two ways that a move could be credited with a false discovery. Subtracting large coordinates can lose the entire displacement of an incenter. The original drawing can appear to violate an identity, or a moved drawing can appear to satisfy a relation by a wide margin in the wrong direction.

## Decision

Use the fast screen to nominate candidates only. On the bounded shortlist, require a false [claim decision](../../packages/claims/src/eval-claim.ts) and separation from zero or a failed order test in the [independent calculation](../../packages/discovery/src/precision.ts). Check its nondegeneracy conditions first. Undefined cannot be a starting state for a change.

Rebuild the independent evaluation on each [rounded drawing](../../packages/discovery/src/position.ts) where the primary check succeeds. Try finer grids on disagreement. Share the evaluation of a successful drawing across the other candidate statements. Withhold every unsupported or contradicted result. Yield between checks and show the number withheld in the results.

## Consequences

An irrational solution can be missed when no decimal placement satisfies the relation. This is a search over reproducible drawings. The extra work is limited by the target and grid budgets. [Tests](../../packages/discovery/test/position-new-facts.test.ts) cover cancellation on either drawing, an initially undefined relation, a genuine change alongside an identity and stopping the check.

## Alternatives

Rechecking only the target in the proposed drawing would leave both existing identities and false additional relations in the list.
