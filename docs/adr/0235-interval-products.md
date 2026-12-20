# ADR-0235 • Select the extremal products before outward rounding

## Context

The independent interval check must still reject numerically plausible coincidences. Replaying four slower development drawings put about 8% of the CPU samples in interval multiplication (4,376 of 51,578). Computing four large integer products, allocating an array and reducing it twice is frequent even when both factors have known signs.

## Decision

Use monotonicity to choose extremal endpoints in [interval multiplication](../../packages/num/src/interval.ts). For a nonnegative first factor the minimum uses the lower endpoint of the second factor and the maximum uses its upper endpoint. Choose the first endpoint according to the sign of the selected second endpoint. A nonpositive first factor reverses the roles of the second endpoints. The same reasoning applies with the factors exchanged.

Only when both factors cross zero do we need four products. Compare the two negative products for the lower bound and the two positive products for the upper bound. Round the lower endpoint down and the upper endpoint up at the existing precision, then apply the existing bounds check. No precision, tolerance or search cap changes.

## Consequences

A [four-corner oracle](../../packages/num/test/interval-product.test.ts) rounds with integer division and a remainder. It checks all 2,025 pairs of intervals on a signed grid, 512 seeded pairs with widely separated exponents and overflow on either side of zero. It passed both before and after the change.

A separate run over 4,096 seeded pairs agreed exactly on both bounds. Median CPU time for 81,920 products over five alternating rounds went from 339 ms to 189 ms on this machine. This measures arithmetic alone. See the [benchmark](../benchmarks/discovery-final.md) for complete searches.

## Alternatives

Using narrower integers or a floating point approximation to discard possible matches would require separate error analysis. The endpoint choice retains the exact same integer extrema.
