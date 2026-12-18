@version 2
@writeup "## ISL 2007 G6\n\nDetermine the smallest positive real number $k$ with the following property. Let $ABCD$ be a convex quadrilateral, and let points $A_1$, $B_1$, $C_1$ and $D_1$ lie on sides $AB$, $BC$, $CD$ and $DA$, respectively. Consider the areas of triangles $AA_1D_1$, $BB_1A_1$, $CC_1B_1$, and $DD_1C_1$; let $S$ be the sum of the two smallest ones, and let $S_1$ be the area of quadrilateral $A_1B_1C_1D_1$. Then we always have $kS_1\\ge S$.\n"
@title "ISL 2007 G6"
# Four corner triangles and an inscribed quadrilateral

A = (-4, -2)
B = (4, -3)
C = (3, 2)
D = (-2, 4)
q = polygon(A, B, C, D)
A_1 = on(segment(A, B), 2/5)
B_1 = on(segment(B, C), 1/3)
C_1 = on(segment(C, D), 1/2)
D_1 = on(segment(D, A), 3/5)
u = polygon(A_1, B_1, C_1, D_1) [color=teal]
