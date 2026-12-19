# ADR-0152 • Shared intersections and the order of equivalent joins

## Context

A displayed concurrence creates a common point for all the lines, even when no point was drawn there. Two descriptions of that meeting can expose a simpler incidence. Repeating the same line with a different pair of marks made a single statement appear several times, sometimes before the collinearity that made the descriptions equivalent.

## Decision

Two transverse lines have exactly one common point. Identify repeated intersection terms and anonymous centers of recorded pencils on those two carriers. Require all four incidences in the explanation. Keep an independently constructed triangle center eligible for recognition. To use a pencil center and a second mark to identify a line, check separation with a finite intersection of the first two unbounded carriers. A missing or parallel pair supplies no position. The coordinate check cannot supply an incidence.

If a line and a proper circle share distinct finite marks A and B, any other common mark C apart from A must equal B. Require the three pairs of incidences. Use actual line and circle carriers. Decline the shortcut if C is separated from both or from neither. Iterate after substitutions so a later route must include the earlier reasons.

Within a tier and tag, prefer a checked collinearity when two different pairs of its points occur as inline joins. Collect pairs from the expressions themselves. Ranking supplies no new facts. Each confirmed relation still has to earn its own derivation to be hidden.

## Consequences

The [intersection tests](../../packages/discovery/test/shared-crossings.test.ts) exercise exact examples in both orders, unnamed and named meetings, coincident marks, distinct roots and missing premises. [Ordering tests](../../packages/discovery/test/join-order.test.ts) cover nested expressions, repeated and unrelated pairs, and priority between tiers. The centroid regression in [closure](../../packages/discovery/test/closure.test.ts) still requires its separate identification. The finder may leave an alternate description visible if an intersection has no known first mark or the explanation exceeds the cost threshold.

## Alternatives

Deduplication by the positions of crossings alone would lose independent statements on an accidentally symmetric drawing. Treating every shared intersection as a construction alias would also preempt recognition of the medians’ meeting as a centroid.
