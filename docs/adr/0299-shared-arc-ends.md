# ADR-0299 Use the known intersection of two arcs in a point condition

## Context

[ADR-0295](0295-shortlist-vertex-order.md) restricts the angle equations of
ISL 2008 G3 to the arcs named by the two cyclic orders. A fixed orientation
sign only works on one side of a reflection. Both the host arc and the
inscribed-angle locus have Q as a known endpoint. The angle at Q itself is
undefined, so Q is explicitly excluded from the locus.

Move A to (−3, 0.0004). The old numerical intersection returned a point
roughly 0.00000000787 units from Q. The rounded point escaped exclusion and
won the distance comparison. At (−3, 0.00001) that could make the goal false.

## Decision

For two arcs that share an endpoint **exactly** and exclude it on the
condition locus, reflect that endpoint across the line of centres. Project
onto the unit normal to the line of centres relative to the shared point.
When both endpoints are already known, use the second directly.

Retain the kernel's count and the double-point convention of `other(P)`.
The second point has the opposite structural side. As for `other(P)`, a
banded double root carries no sign. Exact tangency returns the excluded
point, so there is no admissible solution. The normal carrier, arc, endpoint
and selector filters still apply. Nearby coordinates never establish a
shared endpoint.

## Alternatives

Larger tolerances could discard legitimate nearby points. A fixed sign
would lose the prescribed side when A and B cross PQ. The existing moving
arcs, distance preferences, live angle equalities and cyclicity goal remain.

## Consequences

The general solver remains in use for other carrier pairs. There is no
change to the tolerance constants, serialized form or claim evaluator.
`condition-arc-endpoint.test.ts` checks both signs, exclusion, tangencies
and the ordinary solver. `shortlist-2008-wide.test.ts` checks large drags
in both orientations, shallow arcs and genuinely undefined figures.
