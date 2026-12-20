# ADR-0200 • Account for arithmetic on a construction path

## Context

Two positive controls failed after [ADR-0180](0180-resolution-through-geometry.md). A user can enter a point whose x and y coordinates are very close. Copying the two coordinates into a point lost no information, but the point became unavailable. A second intersection selected by excluding the first can also be part of an ordinary secant calculation. Counting the first root as an input of the second quadratic exhausted the guard.

## Decision

- When two [unchanged field elements](../../packages/discovery/src/resolved-step.ts) are packed into a point, retain their ancestry but skip the comparison of the two different axes at that step. Every computation of a coordinate and every use of the point still goes through the guard.
- [Account for selectors](../../packages/discovery/src/scalar-budget.ts) in path length, scalar work, and maximum incoming growth. Compute nonlinear growth on the actual arguments. Selectors can choose or exclude a candidate but cannot change its coordinates. They are independently evaluated before the selection.

## Consequences

The [chord-end control](../../packages/discovery/test/condition-precision.test.ts) again separates a displacement of 10⁻¹⁹. Both [secant orientations](../../packages/discovery/test/secant-contact.test.ts) regain their explanations. The existing convergence controls still withhold unresolved computations. No tolerance or budget increases.

## Alternatives

Ignoring all contributions from selectors would miss expensive nested expressions. Removing the ancestry of a copied coordinate would lose the history of a later projection.
