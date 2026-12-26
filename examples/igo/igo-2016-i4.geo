@version 2
@writeup "## IGO 2016 Intermediate P4\n\nLet $\\omega$ be the circumcircle of right-angled triangle $ABC$ ($\\angle A = 90^{\\circ}$). Tangent to $\\omega$ at point $A$ intersects the line $BC$ in point $P$. Suppose that $M$ is the midpoint of (the smaller) arc $AB$, and $PM$ intersects $\\omega$ for the second time in $Q$. Tangent to $\\omega$ at point $Q$ intersects $AC$ in $K$. Prove that $\\angle PKC = 90^{\\circ}$.\n"
@title "IGO 2016 Intermediate P4"
# Two tangents and the midpoint of the smaller arc

B = (-4, 0)
C = (4, 0)
ω = diameter_circle(B, C) [color=blue, label="ω"]
A = on(ω, 124)
abc = polygon(A, B, C)
r = mark_right(B, A, C)
t = tangent(A, ω) [color=teal]
P = intersect(t, line(B, C))
s_1 = segment(P, B)
M = intersect(ω, perp_bisector(A, B), opposite_side(C, line(A, B))) [label_angle=135, label_dist=30]
Q = intersect(line(P, M), ω, other(M))
s_2 = segment(P, Q) [color=gray]
u = tangent(Q, ω) [color=teal]
K = intersect(u, line(A, C))
s_3 = segment(K, A)
s_4 = segment(P, K) [color=purple]

claim ∠PKC = 90°
