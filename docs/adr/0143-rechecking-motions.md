# ADR-0143 • Rechecking a claim after small movements

## Context

The [branch challenges](0131-motion-for-every-checked-link.md) evaluate the same claim on the same construction with different free literals. Recreating the argument probes, type table and dependency closures for each movement adds overhead. The current figure's direction and scale can change even with the same dependencies.

## Decision

For each checked link, prepare its claim once. Accept only assignments to the known literal slots of a root free input. This preserves the expressions for claim arguments, assumptions, glider carriers and orientation probes. Start again from the original document on every motion. Recompute the evaluation context and the carrier values on the moved construction, visiting the probes and their ancestors. Prepare afresh for nested edits or a change of carrier kind, including the disappearance of a supporting line. A failed initial preparation also takes the ordinary path.

Each position uses the same current-figure decision with a new seeded noise stream, the same exact budget and full non-degeneracy checks. Preserve every challenge direction, joint motion, slider sample, assumption check and progress yield. The independent local job keeps its existing draw count and seed. Neither a singularity nor a rejected assumption can confirm a fact.

For rational arithmetic on the exact rung, omit reductions that are identities. Two reduced values of common denominator d have numerators coprime to d, so the product with denominator d² is already in lowest terms. Adding an integer preserves the other denominator. For a common-denominator sum, reduce the sum of numerators against that denominator once. Skip leading-bit measurement when the shorter argument of the existing greatest-common-divisor routine fits its direct remainder loop. Every operation still returns the same normal form and passes through the same bit budget.

## Consequences

Only the static part of the check survives between movements. No shared cache or cross-job state is introduced. The [motion comparisons](../../packages/claims/test/positions.test.ts) check the entire decision in both directions of traversal against fresh evaluations, including diagnostics, branch switches, movement of glider supports, a collapsed line, nested coordinates and both rungs. The [arithmetic tests](../../packages/num/test/rational-geometry.test.ts) use an independent plain reduction on signed integers, squares, zero and powers of two.

The package entry point `@geomira/claims/eval-claim` exports `evalAtMoves` in addition to `evalClaim` and `valueOf`. The [export check](../../packages/claims/test/exports.test.ts) extends the existing name list and still checks exact equality. The helper has no worker protocol or UI entry of its own.

## Alternatives

Reusing the original carrier value could keep a glider active on an undefined line or use the wrong size for its perturbations. Reducing the number of challenges or samples would change the evidence shown to the reader.
