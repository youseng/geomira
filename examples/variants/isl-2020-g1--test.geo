@version 2
@writeup "## ISL 2020 G1\n\nLet $ABC$ be an isosceles triangle with $BC=CA$, and let $D$ be a point inside side $AB$ such that $AD<DB$. Let $P$ and $Q$ be two points inside sides $BC$ and $CA$, respectively, such that $\\angle DPB=\\angle DQA=90^\\circ$. Let the perpendicular bisector of $PQ$ meet line segment $CQ$ at $E$, and let the circumcircles of triangles $ABC$ and $CPQ$ meet again at point $F$, different from $C$. Suppose that $P,E,F$ are collinear.\n\nProve that $\\angle ACB=90^\\circ$.\n"
@title "ISL 2020 G1"
# Isosceles trial
# Move C along the symmetry axis and D inside the first half of AB. Check that P and Q are interior and P, E and F collinear before reading the angle.

A = (-4, 0)
B = (4, 0)
C = on(perp_bisector(A, B), 1/2)
abc = polygon(A, B, C)
D = on(segment(A, midpoint(A, B)), 1/2)
P = foot(D, B, C)
Q = foot(D, C, A)
s_1 = segment(D, P) [color=teal]
s_2 = segment(D, Q) [color=teal]
s_3 = segment(P, Q) [color=gray]
m = perp_bisector(P, Q) [color=gray]
E = intersect(m, segment(C, Q))
u = circumcircle(A, B, C) [color=blue]
v = circumcircle(C, P, Q) [color=teal]
F = intersect(u, v, other(C))
z = line(P, F) [color=purple]

claim collinear(P, E, F)
claim ∠ACB = 90°
