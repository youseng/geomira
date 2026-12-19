# ADR-0120 • Recognize a contact and retain the exact range

## Context

The first independent reading of all 76 development diagrams found repeated tangent and radius statements. A segment written inline and given a separate name could supply two different answers to the closure. Using a shared supporting line for the range test would also admit points beyond the endpoints.

## Decision

Use [incidences, centers and perpendicular directions](../../packages/discovery/src/contact-witness.ts) with a complete route to each premise. Require the relevant circle and line types and the ordinary claim non-degeneracy conditions. The following implications each cost one rule application in addition to the premises they consume.

- For any common point of a line and a circle, the line is tangent if it is perpendicular to the radius there. Conversely, projecting the center onto a known tangent gives the point of contact. The foot argument costs one step for identifying the normal. A known point at the same distance from the center as a known radius also belongs to the circle.
- Two circles sharing a point on the line through their distinct centers have a common tangent there, perpendicular to that line. This covers internal and external contact. Require the line, both center incidences and both circle incidences. A mere crossing cannot trigger the rule.

Tangency concerns full supporting curves. For membership require an unrestricted circle. For a segment the ordered pair of defining endpoint references can be reversed without changing the set. For a ray, retain their order. Share [range evidence](../../packages/discovery/src/closure-ranges.ts) only under these identifications or the original range rules. A carrier incidence supplied by a perpendicular foot confers no range information.

A tested membership with a construction witness for incidence on the full supporting curve can supply new information about order. [Keep it visible](../../packages/discovery/test/position-priority.test.ts) at the end of its priority band, after new geometric relations. Explain on its card what the range check adds. This ranking rule grants no premise.

Equal radii can use either direct membership or the preceding projection rule at each end. Require both witnesses and one common center and circle. This comparison concerns the underlying circle only. See the [contact equality tests](../../packages/discovery/test/contact-witness.test.ts).

## Consequences

The finder can account for several givens that were being reported as new. It may still report genuine information about order when membership in a finite range is undecided. [Contact laws](../../packages/discovery/test/contact-witness.test.ts) and [endpoint laws](../../packages/discovery/test/endpoint-ranges.test.ts) cover exact and numeric figures, a displayed premise, near alignment, coincident circles, excluded arcs and extensions of a segment.

## Alternatives

Taking a small residual as a construction premise would lose findings. Suppressing all contacts or all segment memberships would have the same risk.
