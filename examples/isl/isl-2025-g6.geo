@version 2
@writeup "## ISL 2025 G6\n\nLet $ABC$ be a triangle with $\\angle B>\\angle A>\\angle C$. Let $\\Omega$ be the circumcircle of triangle $ABC$. The lines tangent to $\\Omega$ at points $B$ and $C$ intersect at $P$. Lines $BP$ and $AC$ intersect at $E$. Lines $CP$ and $AB$ intersect at $F$. Let $D$ be the reflection of point $A$ in line $EF$. The circumcircles of triangles $DEB$ and $DFC$ intersect again at $Q\\ne D$. Lines $DP$ and $BC$ intersect at $Z$.\n\nProve that points $A,Z$ and $Q$ are collinear.\n"
@title "ISL 2025 G6"
# Tangents and a reflection

A = (-3.25, 6.25) [label_angle=90, label_dist=10]
B = (-4, 0)
C = (4, 0)
abc = polygon(A, B, C)
Ω = circumcircle(A, B, C) [color=gray, label="Ω"]
t_b = tangent(B, Ω) [hidden]
t_c = tangent(C, Ω) [hidden]
P = intersect(t_b, t_c)
E = intersect(t_b, line(A, C))
F = intersect(t_c, line(A, B))
s_1 = segment(E, P) [color=gray]
s_2 = segment(F, P) [color=gray]
s_3 = segment(E, C) [color=gray]
s_4 = segment(F, B) [color=gray]
s_5 = segment(E, F) [color=purple]
D = reflect(A, line(E, F))
u = circumcircle(D, E, B) [color=blue]
v = circumcircle(D, F, C) [color=teal]
Q = intersect(u, v, other(D))
Z = intersect(line(D, P), line(B, C))
s_6 = segment(Z, B) [color=gray]
s_7 = segment(D, P) [color=purple]

claim A, Z, Q collinear
