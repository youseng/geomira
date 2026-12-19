# ADR-0217 • Keep the reserve for nested constructions

## Context

The [nonlinear growth budget](0180-resolution-through-geometry.md) protects the checker from geometric contractions that can erase a difference faster than a fixed-precision calculation can resolve it. It also withheld two ordinary cuts by tangents on a development drawing, plus the polygon using them. A synthetic pair of independent joins exhibited the same loss. Increasing a tolerance would leave the calculation unresolved.

## Decision

Double the [dyadic precision](../../packages/num/src/interval.ts) from 768 to 1,536 fractional bits. Continue reserving half for further operations. The input range, step test, width test, scalar work, path length and maximum magnitude stay unchanged. An unresolved or separated calculation continues to veto a candidate.

The scale itself exceeds a finite double. Convert a double used for [coordinate agreement](../../packages/discovery/src/precision.ts) to its exact binary fraction before scaling. For the reverse conversion of the [interval midpoint](../../packages/num/src/interval-field.ts), the denominator is a power of two. Cancel just the common trailing zero bits and round the resulting fraction once, including subnormals.

## Consequences

All three affected objects passed the calculation in the 1,266-object development scan. Two pre-existing ambiguous right-angle annotations remain unavailable. [Tests](../../packages/discovery/test/deep-cuts.test.ts) compare independent cuts, a displacement, distinct ancestors and an expression beyond the new budget. [Numeric controls](../../packages/num/test/interval-field.test.ts) cover signed ties and generated dyadics, and [contraction controls](../../packages/discovery/test/geometric-convergence.test.ts) remain in force.

The initial paired development trials both found 33 of 41 eligible targets, with no failed audits. Median elapsed time was 4.09 s at 768 bits and 4.02 s at 1,536 bits. Total time rose by 15% and the slowest drawing took 25.4 s under load. These trials ran alongside verification, before specializing the conversion of dyadics.

## Alternatives

Admitting deeper calculations at the original precision erodes the reserve. Switching arithmetic mid-calculation would require retaining two distinct units for all stored coordinates, angle bounds and intermediate comparisons.
