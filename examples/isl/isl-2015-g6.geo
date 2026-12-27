@version 2
@writeup "## ISL 2015 G6\n\nLet $ABC$ be an acute triangle with $AB>AC$, and let $\\Gamma$ be its circumcircle. Let $H$, $M$, and $F$ be the orthocenter of the triangle, the midpoint of $BC$, and the foot of the altitude from $A$, respectively. Let $Q$ and $K$ be the two points on $\\Gamma$ that satisfy $\\angle AQH=90^\\circ$ and $\\angle QKH=90^\\circ$.\n\nProve that the circumcircles of the triangles $KQH$ and $KFM$ are tangent to each other.\n"
@title "ISL 2015 G6"
# Two right angles on a circumcircle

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
