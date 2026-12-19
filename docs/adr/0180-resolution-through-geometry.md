# ADR-0180 • Track loss of precision through geometric constructions

## Context

An independent review produced false equalities and parallel lines that survived 200 local draws even after [the scalar guard](0161-resolution-of-converging-expressions.md). The same error persists under arbitrary translations, rotations and changes of unit. For example, a projection onto a varying line followed by another projection can replace a positive gap t by t²/(1+t²). A chain of ordinary circumcenters can replace a signed offset t by −t²/(2k). Neither sequence reaches zero. Eventually even the 320-bit enclosure can contain the limiting value.

## Decision

- In the [independent arithmetic](../../packages/num/src/interval.ts) use 768 fractional bits. Retain the earlier input and width limits. A separate calculation may reject a result or abstain. It never confirms a claim.
- Give [inline evaluation](../../packages/kernel/src/evaluate.ts) an optional predicate on the output and inputs of each call. The predicate can only withhold a value. The [discovery check](../../packages/discovery/src/resolved-step.ts) records the inputs of each intermediate value, including unnamed terms. Compare point, line, circle and scalar components to their ancestors. If a nonzero gap is resolved but smaller than 2⁻⁶⁴ in absolute or relative terms, withhold that result. This leaves room for squaring before the existing 128-bit guard. A shared ancestor cannot send a rejection across to a sibling.
- In the [work bound](../../packages/discovery/src/scalar-budget.ts), add repeated scalar work through geometry. Limit a path to 128 units, charging eight per geometric call and one per arithmetic call plus the largest fixed literal height. Literal point and glider coordinates are drawing inputs. A glider with a computed argument must pay for its constant arguments too.
- Also propagate a growth estimate. A call contributes one plus its largest charged literal height. Add the largest child estimate once for simple point, carrier and fixed-parameter constructions, twice for a projection, intersection, triangle center or unclassified operation. Withhold growth above half the working precision. A computed exact fraction carries its own height.

## Consequences

[Regression tests](../../packages/discovery/test/geometric-convergence.test.ts) include false point identities, parallel lines through unmarked sections, alternative expressions for a projection, limits absent from the diagram, fractions inside mixed arguments, chains of circumcenters and an independent valid identity. The review also replayed 22 variants. The checks may exclude valid long calculations and increase running time. They are conservative work limits, not mathematical separation bounds for arbitrary constructions. Local testing still supplies the displayed evidence.

## Alternatives

Checking only the final residual misses shared cancellation across the sample. Comparing only adjacent values misses a projection through an intervening midpoint. Counting only calls named foot misses the same calculation expressed as an intersection or reflection. Increasing precision alone postpones the same failure.

## Follow-up checks

A fixed 1° turn and six circumcenters built from named integer coordinates still gave a false squared-length comparison at the initial growth limit. The high-precision screen and the local test both missed it. The budget now charges degree literals in rotations, sines and cosines as fractions of a half-turn and includes expanded scalar work in the same half-precision reserve as nonlinear growth.

The opposite control is a sequence of two straight cuts through an otherwise complicated point. Ordinary joins and meets are cross products of homogeneous coordinates. For the intersection of two such joins, use the sum of the endpoint estimates, including shared inputs each time they occur. This avoids counting an expensive point twice when only one of the two lines uses it. Keep the conservative doubling rule for intersections without that specific structure. The controls use both inline and named lines.

A further test used a [named argument and two cosines](../../packages/discovery/test/angular-convergence.test.ts) followed by only four centers. This produced an incorrect length even with the larger enclosures. Account for the implicit denominator 180 for computed and named degree arguments as well, including tangent and the nonliteral single-parameter glider overload. Charge the angular input before the nonlinear multiplier.

## Export check

The full build identified two new public constants left out of the package's export manifest test. Record `DISCOVERY_STEP_BITS` under tolerance and `INTERVAL_BITS` on the new interval field subpath in the [exact surface test](../../packages/num/test/exports.test.ts). Both names are additions relative to the frozen baseline. Keep the exact name and frozen-object comparisons.
