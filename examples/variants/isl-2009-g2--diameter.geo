@version 2
@writeup "## ISL 2009 G2\n\nLet $ABC$ be a triangle with circumcenter $O$. The points $P$ and $Q$ are interior points of the sides $CA$ and $AB$, respectively. The circle $k$ passes through the midpoints of the segments $BP$, $CQ$, and $PQ$.\n\nProve that if the line $PQ$ is tangent to circle $k$ then $OP=OQ$.\n"
@title "ISL 2009 G2"
# Tangent circle first
# Adjust V, X and Y. Keep the orders A–P–C and A–Q–B.

P = (87/28, 15/14)
Q = (-51/28, 61/14)
M = midpoint(P, Q)
V = on(perp_bisector(P, Q), 305/736) [color=gray, label_angle=180, label_dist=12]
k = diameter_circle(M, V) [color=blue, label="k"]
X = on(k, 1, -8) [label_angle=0, label_dist=9]
Y = on(k, 27, -8)
B = reflect(P, X)
C = reflect(Q, Y)
A = intersect(line(B, Q), line(C, P))
abc = polygon(A, B, C)
O = circumcenter(A, B, C)
s_1 = segment(B, P) [color=gray, dash=dashed]
s_2 = segment(C, Q) [color=gray, dash=dashed]

l = line(P, Q) [color=teal]
s_3 = segment(O, P) [color=purple]
s_4 = segment(O, Q) [color=purple]

claim tangent(l, k)
claim OP = OQ
