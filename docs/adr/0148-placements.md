# ADR-0148 • Order on a drawn range

## Context

A point constructed on the full supporting line can move beyond a drawn endpoint. A statement about its position on a segment or ray can therefore be new even if incidence on the line is immediate. The same distinction applies to arcs. On several drawings the position checks crowded out the geometry.

## Decision

Keep these locally confirmed relations in tier 1, where [the engine](0123-equality-card-titles.md) puts them. Collect adjacent entries flagged as having an established carrier under a collapsed summary with their count. Never put an ordinary new incidence in that summary. Expand to the same statement, explanation, evidence, highlight, claim action and inspection controls as any other card. Keep each original result index and key. Leave the order of the engine and the benchmark unchanged. Count every placement individually in the benchmark and in the simulated ratings.

## Consequences

The [rendering tests](../../apps/web/test/discovery-placements.test.tsx) cover a single position, several adjacent positions, an intervening finding and the placement-only case. The [browser test](../../apps/web/e2e/discovery-evidence.ts) opens a group at 390 × 664, checks the evidence, adds the claim and verifies the stale and undo states.

## Alternatives

Dropping the statement would lose the order information. Treating incidence on a carrier as membership in its drawn range would be unsound. The [construction rules for strict order](0139-order-on-segments.md) still take precedence when applicable.
