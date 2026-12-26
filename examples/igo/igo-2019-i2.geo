@version 2
@writeup "## IGO 2019 Intermediate P2\n\nFind all quadrilaterals $ABCD$ such that all four triangles $DAB$, $CDA$, $BCD$ and $ABC$ are similar to one-another.\n"
@title "IGO 2019 Intermediate P2"
# Four triangles in a quadrilateral

A = (-3, 2)
B = (-4, -2)
C = (3, -2)
D = (2, 3)
quad = polygon(A, B, C, D)
ac = segment(A, C) [color=blue]
bd = segment(B, D) [color=teal]
# Drag the vertices to explore the four triangles.
