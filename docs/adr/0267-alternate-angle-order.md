# ADR-0267 • One parallelism before its restatements

## Context

The independent reviewer found two issues with [parallel lines from
angles](0265-parallel-from-angles.md). A segment pair and their full
lines could occupy two cards. The auxiliary scheduler could also put a
parallelism inferred from a given angle behind an ordinary consequence.
An unrelated midline could then get the earlier slot.

## Decision

Resolve inline arguments in each existing [classification](../../packages/discovery/src/explain.ts)
call. The current closure is authoritative about which parallelisms it
already knows. Once the first pair is displayed, omit further short
readings on the same supports from the main list. Use their complete
derivations, including any shorter independent explanations. A midline
substitution restates an established direction. Do not treat it as a
new angle converse.

Use the same criterion when [ordering inline checks](../../packages/discovery/src/supplement.ts).
Keep the preview bounded by the existing confirmation limit. As before,
a preview cannot supply premises. Run the ordinary local check on the
original expressions.

## Consequences

[Full searches](../../packages/discovery/test/parallel-from-angles.test.ts)
check named and unnamed lines and segments. With three additional
midpoints and a six-check budget, only the pair of lines from the original
angle condition receives the parallel label. The actual budget, arithmetic
and derivation cost threshold remain unchanged. The geometric tests include
mirrored coordinates in addition to rotations.

Dropping a second statement by matching names or comparing directions
numerically could lose a distinct discovery or an independent explanation.
