# ADR-0139 • Explain interior points of segments and rays

## Context

Several development drawings show incidences on segments that follow from how the endpoints were constructed. Membership on the infinite line gives no such information. [ADR-0120](0120-contacts-and-ranges.md) kept midpoints on their own ranges. The same principle extends to other strict interior witnesses.

## Decision

Use a local [index of strict interior points](../../packages/discovery/src/interior.ts) when a segment or ray is present. Work only with defined terms. Require distinct finite endpoints and a point distinct from both endpoints. Form a triangle only when the three vertices are pairwise separated and noncollinear. Use the following sources.

- A midpoint lies between its defining endpoints. A point known to lie on that segment, distinct from either end, is interior. An incidence with just the carrier, such as a perpendicular projection, cannot supply this premise.
- In a proper triangle the incircle touches each side between its endpoints. Use the foot from its incenter to the side line. The incenter must be present in the construction or identified by an equality with an actual witness.
- An internal angle bisector meets the opposite line inside the side, by the positive ratio of the adjacent sides. Require the intersection incidences with both lines. External bisectors are excluded.
- If D is inside BC and E inside AC, the lines AD and BE meet inside both segments. In barycentric coordinates relative to ABC, the two lines prescribe positive ratios B/C and A/C. Their unique common point thus has three positive coordinates. Use only points already known on both lines.
- The center of a proper circle and each strict interior point of one of its chords are inside the disk. The intersection of the open disk with a line containing two distinct circle points is exactly the open chord. Require the actual circle incidences and the line incidences on the second chord.

Each strict interior point lies on the segment and on the two rays with those endpoints in either order. Use the recorded definition of the range even if a larger line class contains the same endpoints. Keep inputs to each deduction, including point and line aliases. A shown premise remains an input to the resulting explanation. Process the relations in bounded steps during closure. No free-point ordering, polygon convexity, point labels or ordering of gliders is assumed.

## Consequences

[Tests](../../packages/discovery/test/interior.test.ts) use 120 seeded triangles in both orientations and check every asserted placement against the claim evaluator. They also cover external bisectors, excircle contacts, a different disk, coincident endpoints, collinear triangles and an indispensable shown premise. The [endpoint controls](../../packages/discovery/test/endpoint-ranges.test.ts) still exclude the foot on an extension.

## Alternatives

Reading the sign of a coordinate parameter from the current picture would hide an observation that depends on where a movable point was placed. Requiring all order information to appear as an explicit point-on-segment call misses the contact and cevian cases.
