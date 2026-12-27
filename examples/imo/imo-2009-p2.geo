@version 2
@writeup "## IMO 2009 P2\n\nLet $ABC$ be a triangle with circumcentre $O$. The points $P$ and $Q$ are interior points of the sides $CA$ and $AB$, respectively. Let $K$, $L$ and $M$ be the midpoints of the segments $BP$, $CQ$ and $PQ$, respectively, and let $\\Gamma$ be the circle passing through $K$, $L$ and $M$. Suppose that the line $PQ$ is tangent to the circle $\\Gamma$. Prove that $OP = OQ$.\n"
@title "IMO 2009 P2"
# A circle through three midpoints tangent to PQ
# Adjust P, Q, V and the two midpoint gliders. Keep P between A and C and Q between A and B.

# Choose the tangency data first. The normal through M carries the opposite diameter endpoint V.
P = (87/28, 15/14)
Q = (-51/28, 61/14)
M = midpoint(P, Q)
V = on(perp_bisector(P, Q), 305/736) [color=gray, label_angle=180, label_dist=12]
Γ = diameter_circle(M, V) [color=blue, label="Γ"]
K = on(Γ, 1, -8) [label_angle=0, label_dist=9]
L = on(Γ, 27, -8)
B = reflect(P, K)
C = reflect(Q, L)
A = intersect(line(B, Q), line(C, P))
abc = polygon(A, B, C)
O = circumcenter(A, B, C)
s_1 = segment(B, P) [color=gray, dash=dashed]
s_2 = segment(C, Q) [color=gray, dash=dashed]

l = line(P, Q) [color=teal]
s_3 = segment(O, P) [color=purple]
s_4 = segment(O, Q) [color=purple]

claim tangent(l, Γ)
claim OP = OQ
