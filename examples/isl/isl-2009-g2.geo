@version 2
@writeup "## ISL 2009 G2\n\nLet $ABC$ be a triangle with circumcenter $O$. The points $P$ and $Q$ are interior points of the sides $CA$ and $AB$, respectively. The circle $k$ passes through the midpoints of the segments $BP$, $CQ$, and $PQ$.\n\nProve that if the line $PQ$ is tangent to circle $k$ then $OP=OQ$.\n"
@title "ISL 2009 G2"
# A circle through three midpoints tangent to PQ

A = (-1, 6)
B = (-4, 0)
C = (4, 0)
abc = polygon(A, B, C)
O = circumcenter(A, B, C)
P = on(segment(A, C), 23/28)
# Q starts at an exact position. Recheck the conditions after dragging.
# After a new snap, rounding can make the exact claim read False.
# Move Q such that dist(Q, line(A, B)) = 0 and angle(center(k), M, P) = 90
Q = (-51/28, 61/14)
X = midpoint(B, P)
Y = midpoint(C, Q)
M = midpoint(P, Q)
s_1 = segment(B, P) [color=gray, dash=dashed]
s_2 = segment(C, Q) [color=gray, dash=dashed]
k = circumcircle(X, Y, M) [color=blue, label="k"]
l = line(P, Q) [color=teal]
s_3 = segment(O, P) [color=purple]
s_4 = segment(O, Q) [color=purple]

claim OP = OQ
