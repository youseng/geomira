# ADR-0168 • Sections cut by two transversals

## Context

A solver can draw a triangle OAB and two transversals through A and B
without marking their intersections with the opposite sides. The join
of the intersections may have a useful direction. Testing all pairs of
arbitrary line intersections would swamp the search.

## Decision

Keep a graph of directly drawn edges (polygon sides, lines, segments and
rays between named points). For each triangle OAB in this graph and
drawn edges BD and AE, let U be the meet of OA and BD and V the meet of
OB and AE. Propose the statement UV parallel to AB if it survives the
residual. Use supporting lines throughout, including when a cut lies
on an extension. Do not infer any order or range membership. Require a
proper base and two defined unmarked cuts. The full nested expression
passes the ordinary independent nearby check and local test before ranking.
No direction or incidence is assumed from this pattern.

Visit the two orders of AB only once. Bound the graph walk, including
misses, by the existing pattern and auxiliary limits. Report exhaustion.
Use the same match and confirmation budgets as the other searches
in [ADR-0118](0118-constructed-incidences.md).

## Consequences

[Tests](../../packages/discovery/test/auxiliary-sections.test.ts) cover
32 configurations of both orientations, sections inside and outside
the triangle, exact rational values, four modular draws per statement,
collapsed and unequal cuts, a marked cut, a parallel pair with no finite
intersection, nested display expressions and the visible caps.

## Alternatives

Building a temporary intersection for each pair of joins and testing all
their pairwise directions would generate many equivalent descriptions.
Restricting cuts to the segments would discard external sections.
