@version 2
@writeup "## ISL 2015 G4\n\nLet $ABC$ be an acute triangle, and let $M$ be the midpoint of $AC$. A circle $\\omega$ passing through $B$ and $M$ meets the sides $AB$ and $BC$ again at $P$ and $Q$, respectively. Let $T$ be the point such that the quadrilateral $BPTQ$ is a parallelogram. Suppose that $T$ lies on the circumcircle of the triangle $ABC$.\n\nDetermine all possible values of $BT/BM$.\n"
@title "ISL 2015 G4"
# Moving parallelogram
# Keep P and Q inside their respective sides of the acute triangle. The circle through B, P and Q must also pass through M.

A = (-4, 0)
C = (4, 0)
B = (1, 6)
abc = polygon(A, B, C)
M = midpoint(A, C)
g = circumcircle(A, B, C) [color=gray]
# Locus of T from circles through B and M. Keep both cuts on the sides.
O = center(g) [hidden]
U = homothety(O, B, dist(B, M)*dist(B, M)/(radius(g)*radius(g))) [hidden]
T = intersect(g, perp(U, line(B, O)), near(C))
P = intersect(segment(A, B), parallel(T, line(B, C)))
Q = intersect(segment(B, C), parallel(T, line(A, B)))
ω = circumcircle(B, P, Q) [color=blue, label="ω"]
V = center(ω)
q = polygon(B, P, T, Q) [color=teal]
s_1 = segment(B, T) [color=purple]
s_2 = segment(B, M) [color=purple]

claim on(M, ω)
