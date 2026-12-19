# ADR-0147 • Auxiliary chords and lengths

## Context

An equal-power comparison can also be read directly as an alignment with the endpoints of a common chord. With only one endpoint in the drawing, an incidence on a radical axis left that endpoint and the other intersection implicit.

## Decision

When the [axis search](0119-unnamed-circle-incidences.md) finds a single marked common point H of two full circles, try the unmarked second intersection X as well. Propose collinearity of H, X and the point being tested for equal powers. Test each form independently, including the nested expression. Require a separate unmarked result for X. Parallel, concentric, tangent and ambiguous constructions furnish no new chord.

To explain a confirmed incidence on an inline radical axis, require two distinct finite points on both circles and a line through both containing the point in question. Include the four circle incidences, three line incidences and all substitutions in the reason. Each common point has zero power to both circles. For a defined radical axis this determines its line.

Also try a cyclic quadrilateral through an unmarked center, two marked points on the corresponding full circle and another marked point away from the circle. On a drawn side known to be tangent to two circles, try an equality of lengths from opposite ends to the two distinct unmarked contacts. The feet use the full supporting line. Retain a rational multiplier as an exact literal throughout the screen, confirmation, inspection and claim edit. The [contact tests](../../packages/discovery/test/auxiliary-contact.test.ts) check the original expressions and cases with a labeled center or foot, an incorrect correspondence, missing tangency or a coincident endpoint.

Both searches share the existing limits for auxiliary proposals and local tests. They supply no additional construction facts or theorem premises.

## Consequences

The ordinary ranking considers the alignment first. If displayed, it can account for the power comparison in the inspector. With only the equal-power statement confirmed, it remains visible. The [tests](../../packages/discovery/test/common-chord.test.ts) cover both circle orders, off-axis points, missing premises, a pre-existing second intersection and tangency.

## Alternatives

A textual rewrite would assume a second intersection even for disjoint circles. Testing just the axis could miss the actual form used in a geometric argument.
