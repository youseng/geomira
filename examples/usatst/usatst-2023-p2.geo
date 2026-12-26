@version 2
@writeup "## USA TST 2023 P2\n\nLet $ABC$ be an acute triangle. Let $M$ be the midpoint of side $BC$, and let $E$ and $F$ be the feet of the altitudes from $B$ and $C$, respectively. Suppose that the common external tangents to the circumcircles of triangles $BME$ and $CMF$ intersect at a point $K$, and that $K$ lies on the circumcircle of $ABC$. Prove that line $AK$ is perpendicular to line $BC$.\n"
@title "USA TST 2023 P2"
# A common tangent intersection on a circumcircle
# Source: https://web.evanchen.cc/exams/IMO-2023-TST.pdf

B = (0, -4)
C = (0, 4)
M = midpoint(B, C) [label_angle=335, label_dist=14]
x = param(0.73, 0.85, 0.788)
y = (1-x*x)*sqrt(2/(2*x*x-1))
T = divide(M, C, x) [hidden]
A = rotate(divide(T, C, y/(1-x)), T, 90)
abc = polygon(A, B, C)
E = foot(B, A, C) [label_angle=85, label_dist=21]
F = foot(C, A, B)
be = segment(B, E) [color=gray, dash=dashed]
cf = segment(C, F) [color=gray, dash=dashed]
u = circumcircle(B, M, E) [color=blue]
v = circumcircle(C, M, F) [color=teal]
l = tangent(u, v, along(-), orient(+))
m = tangent(u, v, along(-), orient(-))
K = intersect(l, m)
w = circumcircle(A, B, C) [color=gray]
ak = segment(A, K) [color=purple]

claim AK perpendicular BC
