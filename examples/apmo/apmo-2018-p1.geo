@version 2
@writeup "## APMO 2018 P1\n\nLet $H$ be the orthocenter of the triangle $ABC$. Let $M$ and $N$ be the midpoints of the sides $AB$ and $AC$, respectively. Assume that $H$ lies inside the quadrilateral $BMNC$ and that the circumcircles of triangles $BMH$ and $CNH$ are tangent to each other. The line through $H$ parallel to $BC$ intersects the circumcircles of the triangles $BMH$ and $CNH$ in the points $K$ and $L$, respectively. Let $F$ be the intersection point of $MK$ and $NL$ and let $J$ be the incenter of triangle $MHN$. Prove that $FJ=FA$.\n"
@title "APMO 2018 P1"
# Two circles tangent at the orthocentre

B = (-3, 0)
C = (5, 0)
# A is a numerical placement. Keep H inside BMNC.
# Move A such that dist(H, line(center(u), center(v))) = 0
A = (0, 8.350503897037119)
abc = polygon(A, B, C)
H = orthocenter(A, B, C)
M = midpoint(A, B)
N = midpoint(A, C)
s_1 = segment(M, N)
u = circumcircle(B, M, H) [color=blue]
v = circumcircle(C, N, H) [color=teal]
g = parallel(H, line(B, C)) [color=gray]
K = intersect(g, u, other(H))
L = intersect(g, v, other(H))
h = line(M, K) [color=blue]
k = line(N, L) [color=teal]
F = intersect(h, k)
J = incenter(M, H, N)
s_2 = segment(M, H) [color=gray, dash=dashed]
s_3 = segment(N, H) [color=gray, dash=dashed]
s_4 = segment(F, J) [color=purple]
s_5 = segment(F, A) [color=purple]

claim FJ = FA
