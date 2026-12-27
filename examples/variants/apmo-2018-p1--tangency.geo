@version 2
@writeup "## APMO 2018 P1\n\nLet $H$ be the orthocenter of the triangle $ABC$. Let $M$ and $N$ be the midpoints of the sides $AB$ and $AC$, respectively. Assume that $H$ lies inside the quadrilateral $BMNC$ and that the circumcircles of triangles $BMH$ and $CNH$ are tangent to each other. The line through $H$ parallel to $BC$ intersects the circumcircles of the triangles $BMH$ and $CNH$ in the points $K$ and $L$, respectively. Let $F$ be the intersection point of $MK$ and $NL$ and let $J$ be the incenter of triangle $MHN$. Prove that $FJ=FA$.\n"
@title "APMO 2018 P1"
# Variable tangent circles
# Move t₀ strictly between −1 and 1. Its sign switches the base projections. Check that the two circles meet at H and avoid collapsed sides.

B = (-3, 0)
C = (5, 0)
# t is the squared altitude divided by the two base projections' product.
# s changes the shape. Its sign exchanges the base projections.
t_0 = param(-1,1,-0.2732143673939756)
s = t_0/(1-t_0*t_0)
t = (5 + sqrt(17))/2 + s*s
v_0 = (3*t-5)*(sqrt(17)+s*s)/(t*(t-2))
q = 2 + s*s*v_0
r = (q + s*sqrt(v_0*(q+2)))/2
D = divide(B, C, r/(1+r)) [hidden]
h_0 = sqrt(t * dist(B, D) * dist(C, D))
A = intersect(perp(D, line(B, C)), circle(D, h_0), same_side(rotate(C, D, 90), line(B, C)))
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
