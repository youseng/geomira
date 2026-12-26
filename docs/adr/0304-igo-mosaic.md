# ADR-0304 Match the printed vertices of the 2023 IGO mosaic

## Context

The original reconstruction of Elementary P1 had all six regular polygons
and an isosceles trapezoid. Its short base was labelled AB. After looking
at [page 6 of the English booklet](https://matematickitalent.mk/uploads/books/-8CaoM3RmEWz9oe_vxWVoA.pdf#page=6)
and [the Brazilian paper](https://www.obm.org.br/content/uploads/2025/10/Provas_IGO_2023.pdf#page=1),
we found that the short base is BC. The question shows only the six tiles.

## Decision

Rotate the figure to match the booklet. A is at the top left of the left
square, B and C are the upper vertices of one triangle and D is the bottom
vertex of the other square. Keep B and C free to set scale and direction.
Keep the statement intact. Check BC ∥ AD and AB = CD under the printed names.
The opening view shows the mosaic. The second view adds just the outline of
ABCD, also available from Layers.

## Alternatives

Rotating the original picture alone would leave the published solutions
using different letters. Always showing the extra edges would change the
picture that students have to interpret.

## Consequences

`apps/web/test/regional-igo-2023-e1.test.ts` uses the same cyclic relabelling
in every regularity, order, angle, side and length check. The original
outline check runs on the second view. New assertions check the positions of
the letters, both layer settings and the six polygons before the reveal.
Saved copies retain their original labels and views.
