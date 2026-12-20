# ADR-0124 • Reject numerical coincidences independently of figure size

## Context

The [review examples](../../scripts/discovery-benchmark/near-coincidences.test.ts) can survive the current-figure check, all 200 local samples and the independent numerical audit. A point at distance 1000 from two small circles enlarges the length band. A secant of one circle can then pass as its tangent. Even with well scaled inputs, the lower clamp on estimated noise admits a small fixed change in a radius, a homothety factor or a rotation. These errors repeat across samples. The finder can propose the resulting statement as a new fact, an identification or a consequence.

## Decision

Keep the decisions in SPEC §§3.1 and 10 and all of [ADR-0110](0110-confirming-and-ranking-discovery.md). Add a rejection check to discovery. Use it after a true ordinary screen decision on the original and on each of three admissible nearby drawings, including temporary probes. After a successful local job, check the actual statement on the original drawing, including inline terms, rebuilt links and inspected consequences. A rejected proposal supplies no displayed premise. This changes neither the sampled job's verdict nor the rungs or counts on the card.

Use the arithmetic interface in SPEC §3.3 for a [closed interval calculation](../../packages/num/src/interval-field.ts). This is an auxiliary evaluation for rejection. It cannot supply a success or an exact verdict.

- Endpoints are integer multiples of 2⁻³²⁰. Round every product, quotient and square root outward, starting with the exact input fractions. Bound magnitudes by 2⁴⁰⁹⁶. Abandon a calculation at the limit, on an uncertain root sign, or if the divisor can be zero. The precision and size bound are resource choices. No geometric tolerance depends on them.
- Enclose π by Machin's identity. Reduce sine and cosine in degrees to a quadrant, and arctangents by reflections and the angle difference from π/4 to arguments of magnitude at most 1/2. Widen the sum by the bound on the next term of the decreasing alternating tail. Bound a direction on a rectangle by its corners when it misses the origin and the angle cut. An uncertain cut supplies no direction.
- Evaluate tools in document order, yielding every eight objects. Each map belongs to one drawing and job. If a tangent or a second intersection requires incidence, continue conditional on that incidence while it remains possible. A point separated from the curve cannot supply it. An uncertain distinctness check stays uncertain, and two references to the same point fail it.
- Reject when a required equality excludes zero, an order is impossible, a required nondegeneracy fails or a construction is undefined in the auxiliary evaluation. A zero inside the interval has no positive force. If a formula is unavailable, also withhold findings whose dimensionless residual exceeds the existing minimum noise floor, using the same size normalization as the ordinary screen. This is a conservative extra filter. It can miss genuine numerical identities.
- The [numerical package](../../packages/num/test/exports.test.ts) adds the interval entry and checks the frozen field object. The [arithmetic properties](../../packages/num/test/interval-field.test.ts) compare with fractions, bracket square roots, test near special angles to 55 decimal places and round trip trigonometric directions. The [discovery tests](../../packages/discovery/test/precision.test.ts) include 60 rotations across reflections, scales and translations, range limits, selectors and degeneracy.

## Consequences

More work for candidates that survived the ordinary screen. The extra calculation can only remove findings. Unsupported numerical solvers, intervals wide enough to include both outcomes and finite samples still limit detection. The interface continues to report exactly the checks performed. Drag evaluation, saved claims, and the deliberately approximate search for special positions keep their existing semantics.

## Alternatives

Raising the sample count cannot detect an error repeated on every sample. Reducing the ordinary tolerance globally would change the behavior of existing drawings. Treating rounded double coordinates as exact fractions would introduce spurious disagreements even for a true incidence.
