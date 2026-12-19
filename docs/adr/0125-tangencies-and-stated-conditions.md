# ADR-0125 • Tangents, angle bisectors and constraints on a selected point

## Context

The first development reading found upper-tier statements that repeated a condition the author entered. It also found tangencies that follow from the definition of the radius or from a second contact and a known bisector. A perpendicular foot may be off the visible segment. Reading a contact as an incidence on the segment would be unsound.

## Decision

Record these as short construction or closure facts, with the [usual derivation](0107-discovery-derivations.md) and checks on any displayed claim.

- For a defined circle centered at O with radius dist(O,l) or passing through foot(O,l), record tangency to the supporting line of l. The radius must come from that same O. The kernel rejects a zero or negative radius and a through point coincident with O. Keep references to named distances and feet as well as inline expressions.
- If two distinct tangents l, m meet at a finite P and the center O is known, OP bisects them. The perpendiculars from O to the lines have equal positive length. Reflection in OP therefore swaps the two lines. Require P and O apart and noncollinear additional marks A, P, B with A on l and B on m. Add the integer row 2 dir(OP) = dir(l) + dir(m) modulo 180°. Use the first 30 tangents of each circle for these pairs, the same cap as for chord endpoints.
- Conversely, from a known tangent l, the row and memberships of P on both lines, reflection in OP supplies tangency of m. Both bisectors work for supporting lines. The witness includes the known tangent, center, memberships, direction facts and signed combination. Never infer a side, segment contact or ray order.
- For a defined two-argument `condition_member` with action `choose`, keep the [host check](0118-constructed-incidences.md) and read the original equation of the hosted `condition_path`. This covers collinearity, equal lengths, positive literal ratios, a radius defined by a distance between points and an ordinary angle defined by another angle. Preserve the original angle arms and the location of the variable. Reject a non-unit rational rounded to one. A numerical coincidence with the measurement of a different angle supplies no relation.
- Require a small residual within the existing minimum noise floor and a true current claim with the original terms before using the equation. In particular, an ill-conditioned selector on a continuum cannot supply it. Discard any saved goals in that check. An ordinary angle gives a directed row only with both orientations from this drawing, under ADR-0039.

## Consequences

The [contact tests](../../packages/discovery/test/tangent-bisector.test.ts) exercise translations, scales, mirrors, both bisectors, missing premises, duplicate lines, collapsed radii and exact rational evaluations. The [condition tests](../../packages/discovery/test/stated-conditions.test.ts) check the corresponding facts and their costs across transformations, reversed arms, unrelated angles and an unresolved choice. More general equivalent constructions can remain unexplained.

## Alternatives

Inferring tangency just from equal angles misses the need for a common point, the center and a known tangent. Treating arbitrary placed members as isolated choices would also admit positions on unrestricted or unclipped loci.
