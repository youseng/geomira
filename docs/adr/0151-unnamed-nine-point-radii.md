# ADR-0151 • Nine-point radii at unnamed midpoints

## Context

The [triangle library](0109-standard-triangle-configurations.md) groups endpoints that are drawn. In a drawing with O, H and N present, a useful radius can end at the midpoint of AH even when no such point is named. Writing that point as an expression lets the solver check and add the relation without inserting an auxiliary object.

## Decision

For a proper base triangle require distinct vertices, circumcenter O, orthocenter H and nine-point center N. Each role must come from the actual construction or a displayed, tested identification of this triangle. Use the same bounded point pairs as the other auxiliary checks. For each vertex A, use K = midpoint(A,H) only if that point is unmarked. Then K − N = (A − O)/2 since 2N = O + H, so OA = 2 NK.

[Propose this relation](../../packages/discovery/src/ninepoint-auxiliary.ts) in the nine-point configuration. Record every supporting identification. Run the same screen and local checks as for any other full expression. The triangle, match, pair, pattern, auxiliary, fact and result limits apply. A cap on the radius scan has its own notice.

## Consequences

[Tests](../../packages/discovery/test/ninepoint-auxiliary.test.ts) check the claims over Q on 56 seeded triangles, both orientations and both acute and obtuse cases. They also check the position and dependencies in a complete job, missing roles, caps, right and flat triangles and duplicate marks. Equilateral and right triangles need no extra radius propositions from this rule.

## Alternatives

Assuming an approximate center would let a failed identification hide an actual observation. Requiring a separate manual midpoint for each vertex would restrict the result to a drawing in which the solver has already identified the relevant auxiliary point.
