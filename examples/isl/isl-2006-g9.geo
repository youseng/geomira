@version 2
@writeup "## ISL 2006 G9\n\nPoints $A_1,B_1,C_1$ are chosen on the sides $BC$, $CA$, $AB$ of a triangle $ABC$, respectively. The circumcircles of triangles $AB_1C_1$, $BC_1A_1$, $CA_1B_1$ intersect the circumcircle of triangle $ABC$ again at points $A_2,B_2,C_2$, respectively ($A_2\\ne A$, $B_2\\ne B$, $C_2\\ne C$). Points $A_3,B_3,C_3$ are symmetric to $A_1,B_1,C_1$ with respect to the midpoints of the sides $BC$, $CA$, $AB$ respectively.\n\nProve that the triangles $A_2B_2C_2$ and $A_3B_3C_3$ are similar.\n"
@title "ISL 2006 G9"
# Three second intersections and three reflections

A = (-1, 6)
B = (-4, 0)
C = (4, 0)
abc = polygon(A, B, C)
A_1 = on(segment(B, C), 1/5)
B_1 = on(segment(C, A), 3/5)
C_1 = on(segment(A, B), 7/10)
w = circumcircle(A, B, C) [color=gray]
u = circumcircle(A, B_1, C_1) [color=gray, dash=dashed]
v = circumcircle(B, C_1, A_1) [color=gray, dash=dashed]
z = circumcircle(C, A_1, B_1) [color=gray, dash=dashed]
A_2 = intersect(w, u, other(A))
B_2 = intersect(w, v, other(B))
C_2 = intersect(w, z, other(C))
A_3 = reflect(A_1, midpoint(B, C))
B_3 = reflect(B_1, midpoint(C, A))
C_3 = reflect(C_1, midpoint(A, B))
x = polygon(A_2, B_2, C_2) [color=blue]
y = polygon(A_3, B_3, C_3) [color=teal]

claim similar(A_2B_2C_2, A_3B_3C_3)
