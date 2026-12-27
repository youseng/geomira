@version 2
@writeup "## ISL 2006 G5\n\nIn triangle $ABC$, let $J$ be the centre of the excircle tangent to side $BC$ at $A_1$ and to the extensions of sides $AC$ and $AB$ at $B_1$ and $C_1$, respectively. Suppose that the lines $A_1B_1$ and $AB$ are perpendicular and intersect at $D$. Let $E$ be the foot of the perpendicular from $C_1$ to line $DJ$.\n\nDetermine the angles $\\angle BEA_1$ and $\\angle AEB_1$.\n"
@title "ISL 2006 G5"
# An excircle and two unknown angles

A = (-4, 0)
B = (4, 0)
C = on(perp_bisector(A, B), 3/5)
abc = polygon(A, B, C)
J = excenter(A, B, C)
w = excircle(A, B, C) [color=teal]
A_1 = foot(J, B, C) [label_angle=75, label_dist=9]
B_1 = foot(J, A, C)
C_1 = foot(J, A, B)
s_1 = segment(A, B_1) [color=gray]
s_2 = segment(A, C_1) [color=gray]
D = intersect(line(A_1, B_1), line(A, B))
E = foot(C_1, D, J)
s_3 = segment(B_1, D) [color=blue]
s_4 = segment(D, J) [color=blue]
s_5 = segment(C_1, E) [color=blue]
s_6 = segment(E, A) [color=purple]
s_7 = segment(E, B) [color=purple]
s_8 = segment(E, A_1) [color=purple]
s_9 = segment(E, B_1) [color=purple]
