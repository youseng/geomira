@version 2
@writeup "## ISL 2020 G1\n\nLet $ABC$ be an isosceles triangle with $BC=CA$, and let $D$ be a point inside side $AB$ such that $AD<DB$. Let $P$ and $Q$ be two points inside sides $BC$ and $CA$, respectively, such that $\\angle DPB=\\angle DQA=90^\\circ$. Let the perpendicular bisector of $PQ$ meet line segment $CQ$ at $E$, and let the circumcircles of triangles $ABC$ and $CPQ$ meet again at point $F$, different from $C$. Suppose that $P,E,F$ are collinear.\n\nProve that $\\angle ACB=90^\\circ$.\n"
@title "ISL 2020 G1"
# Perpendicular feet in an isosceles triangle

A = (-4, 0)
B = (4, 0)
# C starts at an exact position. Moving a vertex may change the conditions.
# After a new snap, rounding can make the exact claim read False.
# Move C such that CA = CB and dist(E, line(P, F)) = 0
C = (0, 4)
abc = polygon(A, B, C)
D = on(segment(A, B), 1/4)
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

claim ∠ACB = 90°
