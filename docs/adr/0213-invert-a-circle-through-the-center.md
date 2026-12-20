# ADR-0213 • Invert a circle through the center

## Context

On a circle through the center of inversion the three other marked points have collinear images. The angle lattice can take a long route to this result. Even a fixed point supplied by [a bisector](0182-perpendicular-bisector-radii.md) could make this look like a useful discovery.

## Decision

For a requested collinearity of three points, [use](../../packages/discovery/src/derive.ts) the recorded inversion and its actual inverse pairs, including equal representatives and fixed points. Require three finite sources and the inversion center, pairwise apart, with witnessed incidence on **one** circle. Carry the map, any fixed points and substitutions, and all four incidence reasons into the conclusion. The ordinary guard on the three images remains in force.

In coordinates with origin at the inversion center, the circle through it has equation $x\cdot x=2u\cdot x$ with $u$ its center. Substituting the inverse point $x=r^2 y/(y\cdot y)$ leaves $2u\cdot y=r^2$, a line.

## Consequences

The collinearity stays available with its premises, including any displayed identification used to locate the center. [Tests](../../packages/discovery/test/invert-circle.test.ts) check reflected drawings over the rationals and prime fields, substitutions, a displaced center, a missing premise, collapsed points and the unavailable image of the center.

In the [incenter–excenter regression](../../packages/discovery/test/trivial-facts.test.ts), the tested arc midpoint places the second endpoint on the circle. Its fixed image now follows without using the incenter–excenter lemma. Of eight units previously filed with that lemma, only the three-link radius class and the midpoint still require it as a displayed configuration. The test pins the new long and short witnesses as well as all three fixed points.

## Alternatives

Adding every inverse carrier to the global angle basis changes unrelated pivots, costs and rankings. On the inversion regression that produced twelve long cards. A local witness avoids that side effect.
