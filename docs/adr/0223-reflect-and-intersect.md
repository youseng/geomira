# ADR-0223 • Reflect a cut point across an axis

## Context

A midpoint or perpendicular bisector in a construction can suggest a useful symmetry. An argument using the reflection may also need the unmarked point where the original line meets the axis. A search using one auxiliary at a time misses such a circle.

## Decision

For each midpoint or perpendicular bisector of two distinct named points, consider the perpendicular bisector as a possible mirror. For a point P constructed by intersecting a full join UV with another object, take its reflection R in this mirror and the intersection M of UV with the mirror. If both are finite and unmarked, try the ordinary four-point circle predicate on M, R, one of U or V and a further named mark. Try both carriers of the original intersection. Consider each axis once up to endpoint order and substitution.

[The search](../../packages/discovery/src/auxiliary-axis.ts) is interleaved with the other auxiliary searches. Its attempts count against both the pattern limit and the overall auxiliary limit. A candidate still passes the common screens and the same local confirmation budget. The resulting claim retains both inline expressions and needs no new drawing objects.

## Consequences

This adds no theorem and makes no assumption of symmetry in the rest of the drawing. [Tests](../../packages/discovery/test/reflected-section.test.ts) check both carrier orders on 24 rational drawings, an offset, both already marked cases, a coincidence broken by perturbation and exhaustion of the pattern allowance.

## Alternatives

Using every possible line as a mirror would consume attempts even on drawings with no indicated midpoint or axis. Assuming a reflected point belongs to a circle without checking it is invalid.
