@version 2
@writeup "## IMO 2007 P4\n\nIn triangle $ABC$ the bisector of angle $BCA$ intersects the circumcircle again at $R$, the perpendicular bisector of $BC$ at $P$, and the perpendicular bisector of $AC$ at $Q$. The midpoint of $BC$ is $K$ and the midpoint of $AC$ is $L$. Prove that the triangles $RPK$ and $RQL$ have the same area.\n"
@title "IMO 2007 P4"
# An angle bisector crossing two perpendicular bisectors

A = (3.2, 5.2)
B = (-4, 0)
C = (4, 0)
abc = polygon(A, B, C)
w = circumcircle(A, B, C) [color=gray]
l = bisector(B, C, A) [color=gray, dash=dashed]
R = intersect(l, w, other(C))
P = intersect(l, perp_bisector(B, C))
Q = intersect(l, perp_bisector(C, A))
K = midpoint(B, C) [label_angle=225]
L = midpoint(C, A)
u = polygon(R, Q, L) [color=teal]
v = polygon(R, P, K) [color=blue]

claim RQ·dist(L, foot(L, R, Q)) = RP·dist(K, foot(K, R, P))
