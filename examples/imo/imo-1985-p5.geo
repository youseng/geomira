@version 2
@writeup "## IMO 1985 P5\n\nA circle with center $O$ passes through the vertices $A$ and $C$ of triangle $ABC$ and intersects the segments $AB$ and $BC$ again at distinct points $K$ and $N$, respectively. The circumscribed circles of the triangles $ABC$ and $KBN$ intersect at exactly two distinct points $B$ and $M$. Prove that angle $OMB$ is a right angle.\n"
@title "IMO 1985 P5"
# Two circumcircles through a vertex and a second intersection
# The English paper prints EBN. The defined point K gives the triangle KBN.

A = (-4, 0)
C = (4, 0)
B = (-2.4, 9)
abc = polygon(A, B, C)
O = on(perp_bisector(A, C), 19/80)
w = circle(O, A) [color=teal]
K = intersect(w, segment(A, B), other(A)) [label_angle=295, label_dist=9]
N = intersect(w, segment(B, C), other(C))
u = circumcircle(A, B, C) [color=gray]
v = circumcircle(K, B, N) [color=blue]
M = intersect(u, v, other(B))
om = segment(O, M) [color=purple]
mb = segment(M, B) [color=purple]

claim ∠OMB = 90°
