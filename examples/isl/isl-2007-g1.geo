@version 2
@writeup "## ISL 2007 G1\n\nIn triangle $ABC$, the angle bisector at vertex $C$ intersects the circumcircle and the perpendicular bisectors of sides $BC$ and $CA$ at points $R$, $P$, and $Q$, respectively. The midpoints of $BC$ and $CA$ are $S$ and $T$, respectively.\n\nProve that triangles $RQT$ and $RPS$ have the same area.\n"
@title "ISL 2007 G1"
# A bisector crossing two perpendicular bisectors

A = (3.2, 5.2)
B = (-4, 0)
C = (4, 0)
abc = polygon(A, B, C)
w = circumcircle(A, B, C) [color=gray]
l = bisector(B, C, A) [color=gray, dash=dashed]
R = intersect(l, w, other(C))
P = intersect(l, perp_bisector(B, C))
Q = intersect(l, perp_bisector(C, A))
S = midpoint(B, C) [label_angle=225]
T = midpoint(C, A)
u = polygon(R, Q, T) [color=teal]
v = polygon(R, P, S) [color=blue]

claim RQ·dist(T, foot(T, R, Q)) = RP·dist(S, foot(S, R, P))
