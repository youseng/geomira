@version 2
@writeup "## JBMO 2018 P4\n\nLet $ABC$ be an acute triangle, $A^{\\prime}, B^{\\prime}$ and $C^{\\prime}$ be the reflections of the vertices $A, B$ and $C$ with respect to $BC, CA$, and $AB$, respectively, and let the circumcircles of triangles $ABB^{\\prime}$ and $ACC^{\\prime}$ meet again at $A_{1}$. Points $B_{1}$ and $C_{1}$ are defined similarly. Prove that the lines $AA_{1}, BB_{1}$ and $CC_{1}$ have a common point.\n"
@title "JBMO 2018 P4"
# Six circles through the reflected vertices

A = (-0.7, 9.1) [label_angle=66, label_dist=22]
B = (-4, 0)
C = (4, 0)
abc = polygon(A, B, C)
A' = reflect(A, line(B, C))
B' = reflect(B, line(C, A))
C' = reflect(C, line(A, B))
u = circumcircle(A, B, B') [color=blue]
v = circumcircle(A, C, C') [color=blue]
A_1 = intersect(u, v, other(A))
w = circumcircle(B, C, C') [color=teal]
x = circumcircle(B, A, A') [color=teal]
B_1 = intersect(w, x, other(B))
y = circumcircle(C, A, A') [color=purple]
z = circumcircle(C, B, B') [color=purple]
C_1 = intersect(y, z, other(C))
a = line(A, A_1)
b = line(B, B_1)
c = line(C, C_1)
P = intersect(a, b) [hidden]

claim a, b, c concurrent
