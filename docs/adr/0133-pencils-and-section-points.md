# ADR-0133 • Separate a pencil vertex from its section points

## Context

[ADR-0040](0040-ideal-points-and-projective-maps.md) relates the cross ratio of a pencil to that of its section on a line or a circle through the vertex. Of the two intersections of a line of the pencil with the circle, only the one other than the vertex can be used directly. A nearest-intersection selector can supply the vertex under a fresh name. Different term classes do not exclude this case.

## Decision

For either direction of the rule require five pairwise separated finite marks in addition to the existing incidence and distinct line requirements. Check that the vertex and the first two marks form a proper triangle. On a line this excludes the center lying on the section. On a circle it excludes using the center of projection as the first or second mark. The separation check excludes it in all four positions. The source cross ratio and all incidences stay in the derivation. No numerical measurement establishes the ratio.

## Consequences

The [two directions](../../packages/discovery/test/pencil-guards.test.ts) each have a counterexample evaluated over the rationals. The same tests include 36 separated configurations with both directions, signed scaling and translation. An ideal point or an unnamed point with no coordinates may leave a valid relation visible.

## Alternatives

Rejecting only identical object IDs admits a fresh intersection at the vertex. Handling a tangent as a limiting chord needs an explicit tangent premise. It does not follow just from membership at the common point.
