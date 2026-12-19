# ADR-0228 • Check the earlier and shorter inversion routes

## Context

The frozen [map regression](../../packages/discovery/test/trivial-facts.test.ts) includes a triangle, its incenter I, excenter Iₐ, the second intersection M of AI with the circumcircle and inversion in the circle k with center M through B. The test checked that the finder never offers the fixed points as unexplained discoveries. [ADR-0213](0213-invert-a-circle-through-the-center.md) also pinned the routes to two of their consequences.

Two independent constructions now lead to these consequences. [ADR-0229](0229-shared-angle-bisectors.md) can recognize collinearity from a doubled turn with a nonzero dot product. [ADR-0230](0230-stated-right-angles-and-chords.md) lets any of the three chords supply the cyclicity witness. These changes affect which candidates need local tests and which derivation a result displays.

## Decision

Run the same drawing and budget. Keep the three tested identifications, all three fixed points with their owners, the two configuration results, all four previous long results, no unexplained result and the verdict and conclusion checks. Add the following requirements.

- Inspect the original statement that C, A′ and B′ are collinear through the construction list, including its own successful local test and short doubled-angle witness with no displayed parent. Require short witnesses for both cyclicities. Require the previous length ratio and the alternative using C′.
- Independently verify the incidences of C, I and Iₐ on k and supply them as premises. Require the two earlier final steps, “Invert a circle through the center” and “Points on one circle”, with their actual parent keys.
- The two 60-test runs at `aa9760c` and `6c0f549` differ by three test slots and a choice of radius. The later run checks three additional sums. Require the 180° sum and one 90° sum to have short witnesses. The remaining 90° sum has a long angle derivation using the three displayed identifications. Check its statement, threshold and parents.

## Consequences

The test continues to pin the old routes in the presence of their hypotheses. It also verifies the order and evidence that a user sees with the current rules. No tolerance, cost threshold or budget changes.

## Alternatives

Requiring only that a statement occur somewhere would miss losses of evidence. Requiring the previous rule label in the general search would prevent an earlier or shorter explanation from taking priority.
