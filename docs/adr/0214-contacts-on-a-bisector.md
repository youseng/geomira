# ADR-0214 • Project the center to the other tangent

## Context

If the center of a circle lies on the bisector of two lines, and a radius is the distance to one line, the foot on the other line is also on the circle. The finder knew the two tangents. A separate membership query for the second foot still appeared as a discovery.

## Decision

For [point-on-circle queries](../../packages/discovery/src/contact-witness.ts), first recover the perpendicular from the actual center onto a line through the point. Use a recorded tangency when available. Otherwise use the existing [reflection test](../../packages/discovery/src/tangent-bisector.ts) with its full angle combination, center, meeting point, directions and first tangency. Require positive separation of the center and foot. Reflection in either bisector preserves the unsigned distance to the line.

## Consequences

The result is membership of the whole circle only. The [tests](../../packages/discovery/test/bisector-contact.test.ts) check 48 reflected drawings, internal and external bisectors, both forms of the foot tool, correct use of a separate displayed premise and controls with the wrong center, radius or foot.

## Alternatives

An assumption based on equal displayed radii would also hide a coincidence. Adding all possible reflected tangencies to the construction would enlarge the angle lattice even when no contact is queried.
