# ADR-0252 • Check what the ranking removed

## Context

A solver reading an unfamiliar fact needs a reason for its placement.
Inspecting only the visible list misses problems in lower tiers, especially
entries beyond the first page. The [goal benchmark](../benchmarks/discovery-metrics.md)
and [solution review](../benchmarks/discovery-solution-protocol.md) measure
retrieval and the correctness of displayed links. Human assessments of
familiarity vary, even when the readers see the same statements.

## Decision

Add a separate, offline [audit](../../scripts/discovery-audit.ts). Use the
same goal-free construction, assumptions, seed and default search, including
drawings without saved goals. The default corpus is development only.
At a checkpoint, run `pnpm discovery:audit --all --out report.md`.

1. Visit each tier 2 and 4 entry and both kinds of hidden list, including
   all remaining pages. Require the expected number of hidden entries.
   For each entry check the current value. Reconstruct the construction
   derivation when it is absent from the compact result. Follow the
   references from available premises in order, check for reuse of output
   keys and require the final key to match the entry. A folded conclusion
   must have its premises earlier in the list. Check a construction entry
   with no displayed premises. A consequence must cite the result it is
   filed under and cannot use a later result. Check the cost threshold
   for hidden entries. Exit with an error if any of these checks fail.
2. Separately count a few common restatements in each part of the result.
   Use a [small independent reader](../../scripts/discovery-review/direct.ts)
   of the syntax, including endpoint reversals. Count a supplementary
   angle pair only when it spans the same chord and the four points are
   already known to be cyclic. Include each explicit link of an equality
   class. The [controls](../../scripts/discovery-review/explanations.test.ts)
   distinguish information already available from a later observation.
   Three arguments to `circle` supply points on the circle, including
   when a point is written inline. Only the two-argument form specifies
   the center first. Track explicit centers, diameter endpoints and
   gliders on the named circle even when a defining term is unnamed.

## Consequences

The first check finds broken references or a disagreement on the original
drawing. It cannot establish that every intermediate step follows for all
positions. The independent geometric tests of each rule and fresh checks
on visible links still apply.

The counts flag possible repetitions for review. Inline terms, extended
classes and unfamiliar configurations still need inspection. Feeding
the independent counts into ranking would couple the measurement to the
feature it checks. Nothing in the runtime depends on this script.
