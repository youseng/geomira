# ADR-0141 • Drawn edges and repeated auxiliary constructions

## Context

[ADR-0115](0115-auxiliary-constructions-in-discovery.md) chooses the earliest two distinct marks to name a join. In a diagram with auxiliary points this can make a concurrence hard to recognize. Repeated proposals involving nonisolated intersections can exhaust the finite search before it reaches a useful meet.

## Decision

- Prefer the first drawn edge on each known line class. This can be a pair of consecutive polygon vertices (including the closing edge), a segment or a ray. Require distinct points within the point pool. Continue to use the ordinary earliest pair for other carriers. Write a full line explicitly. The original range is unchanged.
- When the third line in a proposed concurrence shares a marked endpoint with either earlier line, the intersection of that pair is already marked or the pair is coincident. Leave such cases to the ordinary scan. When looking for an unnamed midpoint lying on a line, pass over the weaker proposal if both endpoints already pass the incidence window. These are proposal filters only. Numerical proximity supplies no premise. Keep the 120 pairs, 20,000 attempts and 64 matches of ADR-0115.
- If an actual construction guarantees that a point lies on an internal bisector, the same incidence holds after substituting known equals for the point and any of the three arguments. Permit exchange of the two outer arguments. Require a proper angle, the original incidence and equality witnesses for **all** substitutions. Charge one application on top of those inputs. An opposite ray may determine the external bisector and cannot be substituted.

## Consequences

A drawing with a segment and an older helper point on its line can now show a concurrence in the form the solver drew. Incidental collinearity can exclude an auxiliary proposal. The [tests](../../packages/discovery/test/joins.test.ts) check 48 seeded examples with explicit edges, nonisolated intersections, midpoint crossings, and 60 triangles with reversed rays and missing equalities. The existing inversion example keeps its original tiers and group count.

## Alternatives

Increasing the search limit would preserve the duplicate work. Treating collinear points as interchangeable in an angle would lose the distinction between its two bisectors.
