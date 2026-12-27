@version 2
@writeup "## IMO 2015 P3\n\nLet $ABC$ be an acute triangle with $AB > AC$. Let $\\Gamma$ be its circumcircle, $H$ its orthocentre, and $F$ the foot of the altitude from $A$. Let $M$ be the midpoint of $BC$. Let $Q$ be the point on $\\Gamma$ such that $\\angle HQA = 90^\\circ$, and let $K$ be the point on $\\Gamma$ such that $\\angle HKQ = 90^\\circ$. Assume that the points $A$, $B$, $C$, $K$ and $Q$ are all different, and lie on $\\Gamma$ in this order.\n\nProve that the circumcircles of triangles $KQH$ and $FKM$ are tangent to each other.\n"
@title "IMO 2015 P3"
# Two circles through K

A = (2, 7)
B = (-4, 0)
C = (4, 0)
abc = polygon(A, B, C)
Γ = circumcircle(A, B, C) [color=blue, label="Γ"]
H = orthocenter(A, B, C)
F = foot(A, B, C)
M = midpoint(B, C)
af = segment(A, F) [color=gray]
# Keep the order A, B, C, K, Q with all points distinct.
Q = intersect(Γ, diameter_circle(H, A), other(A))
u = diameter_circle(H, Q) [color=teal]
K = intersect(Γ, u, other(Q))
aq = segment(A, Q) [color=gray]
qh = segment(Q, H) [color=gray]
qk = segment(Q, K) [color=gray]
kh = segment(K, H) [color=gray]
r = mark_right(H, Q, A)
s = mark_right(H, K, Q)
v = circumcircle(F, K, M) [color=purple]

claim tangent(u, v)
