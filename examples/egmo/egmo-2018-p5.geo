@version 2
@writeup "## EGMO 2018 P5\n\nLet $\\Gamma$ be the circumcircle of triangle $ABC$. A circle $\\Omega$ is tangent to the line segment $AB$ and is tangent to $\\Gamma$ at a point lying on the same side of the line $AB$ as $C$. The angle bisector of $\\angle BCA$ intersects $\\Omega$ at two different points $P$ and $Q$.\n\nProve that $\\angle ABP=\\angle QBC$.\n"
@title "EGMO 2018 P5"
# A circle between a side and the circumcircle
# Keep T on AB and the bisector cutting the circle twice. If the two cuts disappear, slide T closer to the bisector.

A = (-4, 0)
B = (4, 0)
C = (-1.9, 6.1)
abc = polygon(A, B, C)
Γ = circumcircle(A, B, C) [color=blue, label="Γ"]
O = circumcenter(A, B, C) [hidden]
T = on(segment(A, B), 29/50) [label="", width=2]
U = intersect(Γ, perp_bisector(A, B), opposite_side(C, line(A, B))) [hidden]
X = intersect(Γ, line(U, T), other(U)) [label="", width=2]
K = homothety(O, X, dist(X, T) / dist(X, U)) [hidden]
Ω = circle(K, T) [color=teal, label="Ω", label_angle=225, label_dist=7]
b = bisector(B, C, A) [color=gray]
P = intersect(Ω, b, along(-))
Q = intersect(Ω, b, other(P))
p = segment(B, P) [color=purple]
q = segment(B, Q) [color=purple]
