# ADR-0145 • Contact from the center distance

## Context

A drawing can prescribe tangency without using a tangent tool. In particular a constructor can choose the center O of one circle on the auxiliary circle about P of radius R − r. On the center line only one of the two ends of each diameter gives their contact.

## Decision

Require two defined positive circles a(O, R), b(P, r) with distinct finite centers. O must be a glider or a constructed intersection on the explicit circle about P of radius d. Read d from a sum or a difference of the two radii. Match a radius by the same number reference or literal, or by the distance between its named center and its named anchor in either order. Separate occurrences of a movable inline point do not establish identity. The auxiliary circle itself requires d > 0.

Let u point from O to P and have length one. The membership on the other circle follows only for the following branches of the intersection with the full center line. Each selector uses the other center and is the only selector.

| d     | Contact           | On a       | On b       |
| ----- | ----------------- | ---------- | ---------- |
| R + r | O + R u = P − r u | near P     | near O     |
| R − r | O + R u = P + r u | near P     | far from O |
| r − R | O − R u = P − r u | far from P | near O     |

In each case both tangent lines are normal to u at the common point. Record the tangency and the justified incidences with their construction reason. The scan indexes circles by center and diameter endpoints by circle, other center and selector. Yield during both indexing and matching.

## Consequences

Subsequent angle and incidence rules can use a selected endpoint. When the prescribed distance, reference, full diameter line or selector cannot be read, the corresponding shortcut is unavailable. The [tests](../../packages/discovery/test/radius-contact.test.ts) cover both orders of internal contact, external contact, reversed axes, gliders, nested intersections, incidental coincidences, independent inline inputs and undefined radii.

The contact scan and the term builder both import the recorded instance type from the closure data module. Keeping the type in the builder created a circular dependency detected by the dependency check.

## Alternatives

Measurements of distance or near equality of the two roots cannot supply the tangency. Always taking the closest end would accept the wrong branch on the inside circle.
