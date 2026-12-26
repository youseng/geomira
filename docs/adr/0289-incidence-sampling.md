# ADR-0289: Give the incidence law a carrier in every random construction

## Context

At the mutation scale L13 checks 75 documents. On 9a75f34 the ModPField seed
yields 74 incident pairs, below the unchanged requirement of more than 75.
Running the same law on 0201c6e6 and its child 4cfa396b gives 109 and 74
respectively. Adding `otherwise` changed the registry index drawn for a
given random value. In a controlled run removing just that choice from
the generator, all 75 documents changed, even though the full run called
`otherwise` only three times. 41 of the 75 full-registry documents had no
usable line or circle in this field.

## Decision

For L13 only, request an extra line through the first two random free points
after the last random call. Keep the same calls, seeds, depth limit, point
pairs, thresholds, transformations and tolerances. Count and check the
additional pairs with the existing exact and floating predicates. A
coincidence still goes through the ordinary evaluator.

The frozen files `packages/kernel/test/helpers/fuzz.ts` and
`packages/kernel/test/laws/l13-incidence.test.ts` only gain lines. The
regression in `packages/kernel/test/fuzz-incidence.test.ts` checks that
the prior document is an exact prefix, that drawing the transformation
starts in the same RNG state, and that the new line evaluates in the
mutation corpus.

## Consequences

Every other law sees its original documents. At quarter scale the law
now checks 234 incident and 414 apart pairs over the prime field. At full
scale it checks 988 and 1727. Adding a registry entry may still move
coverage among tools, but the law has a dependable source of both kinds
of point–line pair. The law also still exercises circles and arcs.

## Alternatives

Changing the threshold or the seeds would hide the coverage problem.
Biasing the random tool picker would change every other law and replace
some of the constructions under test. Extending the document retains all
of them at a small increase in test time.
