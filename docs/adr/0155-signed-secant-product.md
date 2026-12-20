# ADR-0155 • A constructed pair of tangent circles

## Context

One way to construct two circles through A and B tangent to a given line through O uses a circle centered at O with radius √(OA · OB). It cuts the line at P and Q. A finder that only recognizes a tangent tool can report the given tangencies twice, once on the drawn segment and once on its full carrier. Unsigned lengths alone do not justify tangency.

## Decision

Require distinct finite O, A, B, P, Q, witnessed collinearity of O, A, B and the literal geometric mean construction with O as the center and a common endpoint of the factors. Require the incidences of P and Q with that circle and the line through O. Also require two circles through A and B, one through P and one through Q, with distinct centers under the [separation checks](0160-reliable-orientations.md).

The points P and Q are antipodes. If A and B lay on opposite rays from O, the signed power of O with respect to (ABP) would equal −OA · OB = −OP². The other intersection on OP would be Q, making (ABP) and (ABQ) the same circle. Thus A and B lie on the same ray. The signed power is OP², so the second intersection is P again and the line is tangent at P. The same argument applies at Q.

Retain the actual incidences and aliases, including a shown secant premise if required. Use the original geometric mean definition and its center even when adding a midpoint changes the class representative. Tangency applies to the entire carrier. This deduction gives no position on a segment or arc.

## Consequences

The [tests](../../packages/discovery/test/secant-contact.test.ts) cover 60 exact constructions with both orientations and argument orders, 36 opposite-ray configurations, a missing secant, an unrelated radius, mistaken endpoints, a single circle, a changed center and an additional midpoint. The [rule](../../packages/discovery/src/secant-contact.ts) can miss a valid contact when the companion circle is absent.

## Alternatives

Inferring the ray order from the current placement alone could hide a meaningful choice of position. A squared unsigned power equation is also true on the opposite-ray counterexamples.
