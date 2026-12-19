# ADR-0127 • Contacts at a projected point or on a line through unnamed centers

## Context

In the first development reading, the finder surfaced contacts at the end of a diameter and at the foot of an incircle radius. The centers can both be anonymous terms. A projection can supply one incidence that is missing from the initial list of circle points.

## Decision

Extend [ADR-0120](0120-contacts-and-ranges.md) and [ADR-0125](0125-tangencies-and-stated-conditions.md).

- Require two distinct circle classes, known finite centers separated beyond the ordinary band and a known line carrying the centers. Allow the nondegeneracy check to read an already evaluated term even if no object names it. No coordinates supply collinearity or incidence.
- Look at marks of either circle on that line. Require an incidence witness for each circle. For a missing witness, use the existing equal-radius or tangent-projection rule. Include every premise in the derivation. A common point on this line supplies the common tangent perpendicular to it, for either internal or external contact.
- Recognize the line of the three-argument perpendicular foot when the kernel supplies it. The tangent to a circle centered at the source of the projection and through that foot is the full line. This supplies the same contact as the two-argument form.

## Consequences

The [tests](../../packages/discovery/test/shared-contact.test.ts) cover 40 diagrams with unnamed centers, 32 with a given tangent and exact rational contact, 32 with bisectors of both orientations and cases of overlapping circles, missing incidences and off-axis points. A known tangent used as a premise remains visible. A common point without the center line cannot trigger this rule.

## Alternatives

Requiring named centers makes a naming choice affect discovery. Computing a normal line from approximate coordinates would introduce unsupported premises. Registering every anonymous point as an object in the closure would also change unrelated rules and the size of the angle search.
