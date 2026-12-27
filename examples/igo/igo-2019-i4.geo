@version 2
@writeup "## IGO 2019 Intermediate P4\n\nLet $ABCD$ be a parallelogram and let $K$ be a point on line $AD$ such that $BK=AB$. Suppose that $P$ is an arbitrary point on $AB$, and the perpendicular bisector of $PC$ intersects the circumcircle of triangle $APD$ at points $X$, $Y$. Prove that the circumcircle of triangle $ABK$ passes through the orthocenter of triangle $AXY$.\n"
@title "IGO 2019 Intermediate P4"
# Two circles through a vertex of a parallelogram
# Require K distinct from A and two distinct crossings on the perpendicular bisector.

A = (0, 0)
B = (6, 0)
D = (1, 7)
C = translate(B, A, D)
quad = polygon(A, B, C, D)
K = reflect(A, perp(B, line(A, D))) [label_angle=295]
bk = segment(B, K) [color=gray]
P = on(segment(A, B), 2/3)
pc = segment(P, C) [color=gray, dash=dashed]
l = perp_bisector(P, C) [color=teal]
u = circumcircle(A, P, D) [color=blue]
X, Y = intersect(l, u)
ax = segment(A, X) [color=teal]
ay = segment(A, Y) [color=teal]
v = circumcircle(A, B, K) [color=purple]
H = orthocenter(A, X, Y)

claim on(H, v)
