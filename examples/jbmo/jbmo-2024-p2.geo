@version 2
@writeup "## JBMO 2024 P2\n\nLet $ABC$ be a triangle such that $AB < AC$. Let the excircle opposite to $A$ be tangent to the lines $AB, AC$ and $BC$ at points $D, E$ and $F$, respectively, and let $J$ be its centre. Let $P$ be a point on the side $BC$. The circumcircles of the triangles $BDP$ and $CEP$ intersect for the second time at $Q$. Let $R$ be the foot of the perpendicular from $A$ to the line $FJ$. Prove that the points $P, Q$ and $R$ are collinear.\n\n(The excircle of a triangle $ABC$ opposite to $A$ is the circle that is tangent to the line segment $BC$, to the ray $AB$ beyond $B$, and to the ray $AC$ beyond $C$.)\n"
@title "JBMO 2024 P2"
# An excircle and two circles through P

A = (-1.6, 5.5)
B = (-4, 0)
C = (4, 0)
abc = polygon(A, B, C)
J = excenter(A, B, C)
D = foot(J, A, B)
E = foot(J, A, C)
F = foot(J, B, C)
ω = circle(J, F) [color=gray]
b = segment(B, D)
c = segment(C, E)
P = on(segment(B, C), 31/100)
u = circumcircle(B, D, P) [color=blue]
v = circumcircle(C, E, P) [color=teal]
Q = intersect(u, v, other(P))
R = foot(A, F, J) [label_angle=0]
h = segment(R, J) [color=purple]
r = segment(A, R) [color=purple]

claim PQR collinear
