@version 2
@writeup "## IMO 2009 P2\n\nLet $ABC$ be a triangle with circumcentre $O$. The points $P$ and $Q$ are interior points of the sides $CA$ and $AB$, respectively. Let $K$, $L$ and $M$ be the midpoints of the segments $BP$, $CQ$ and $PQ$, respectively, and let $\\Gamma$ be the circle passing through $K$, $L$ and $M$. Suppose that the line $PQ$ is tangent to the circle $\\Gamma$. Prove that $OP = OQ$.\n"
@title "IMO 2009 P2"
# A circle through three midpoints tangent to PQ

A = (-1, 6)
B = (-4, 0)
C = (4, 0)
abc = polygon(A, B, C)
O = circumcenter(A, B, C)
P = on(segment(A, C), 23/28)
p = dist(A, P) * dist(P, C)
c = dist(A, B)
Q = divide(A, B, (1 - sqrt(1 - 4 * p / (c * c))) / 2)
K = midpoint(B, P)
L = midpoint(C, Q)
M = midpoint(P, Q)
s_1 = segment(B, P) [color=gray, dash=dashed]
s_2 = segment(C, Q) [color=gray, dash=dashed]
Γ = circumcircle(K, L, M) [color=blue, label="Γ"]
l = line(P, Q) [color=teal]
s_3 = segment(O, P) [color=purple]
s_4 = segment(O, Q) [color=purple]

claim OP = OQ
