# ADR-0233 • Check each special position again after reopening

## Context

The [goal benchmark](../benchmarks/discovery-metrics.md) and [solution review](../benchmarks/discovery-solution-protocol.md) ask whether a statement survives motion. A special position has a different purpose. It offers a move that makes a previously false relation true on one drawing. The decimal document must reproduce what the user saw.

## Decision

Use `pnpm discovery:positions` on development drawings and add `--all` only at a checkpoint. The [runner](../../scripts/discovery-positions.ts) retains the geometry and assumptions and strips the saved goals and descriptive text. Use the default budget and seed 12035. Drain the job without a wall-clock stop.

[Recheck](../../scripts/discovery-review/positions.ts) every relation on the original drawing. It must be false. Include the solved target and all its companions as claims in the rounded document. Print the saved form, read it again and evaluate each claim. Its result must be true at the reported level of evidence. Preserve hypotheses, objects and their availability, including finite points. A failed comparison or a broken round trip fails the run.

## Consequences

A drawing with no suggestions remains in the totals. The check counts each placement where a relation occurs. A relation at two positions counts twice. The [controls](../../scripts/discovery-review/positions.test.ts) cover zero results, missing premises, an omitted target, an unchanged placement and an incorrect label. These checks exercise the saved drawing and its evaluator. The [independent interval check](0192-check-the-change.md) is part of the job itself.

## Alternatives

Counting the initial target alone would miss errors in the other relations listed for a position. Perturbing a successful position would usually destroy the relation the user requested.
