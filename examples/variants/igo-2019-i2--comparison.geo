@version 2
@writeup "## IGO 2019 Intermediate P2\n\nFind all quadrilaterals $ABCD$ such that all four triangles $DAB$, $CDA$, $BCD$ and $ABC$ are similar to one-another.\n"
@title "IGO 2019 Intermediate P2"
# Comparison family
# Drag A and B apart and slide C away from B. Compare all four triangles across different side ratios.

A = (-3, 2)
B = (-3, -2)
C = on(perp(B, line(A, B)), 3/2)
D = translate(A, B, C)
quad = polygon(A, B, C, D)
ac = segment(A, C) [color=blue]
bd = segment(B, D) [color=teal]
claim similar(D, A, B, A, D, C)
claim similar(D, A, B, B, C, D)
claim similar(D, A, B, C, B, A)
