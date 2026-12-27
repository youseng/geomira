@version 2
@writeup "## ISL 2024 G3\n\nLet $ABCDE$ be a convex pentagon and let $M$ be the midpoint of $AB$. Suppose that segment $AB$ is tangent to the circumcircle of triangle $CME$ at $M$ and that $D$ lies on the circumcircles of triangles $AME$ and $BMC$. Lines $AD$ and $ME$ intersect at $K$, and lines $BD$ and $MC$ intersect at $L$. Points $P$ and $Q$ lie on line $EC$ so that $\\angle PDC=\\angle EDQ=\\angle ADB$.\n\nProve that lines $KP$, $LQ$, and $MD$ are concurrent.\n"
@title "ISL 2024 G3"
# A circle tangent at a side midpoint
# Move the gray center on the perpendicular at M. Keep ABCDE convex and E, Q, P, C in order. The two angle conditions alone allow other rays.

A = (-4, 0)
B = (4, 0)
M = midpoint(A, B)
O = on(perp(M, line(A, B)), 7/8) [label="", color=gray]
w = circle(O, M) [color=gray]
C = on(w, 0)
E = on(w, 170)
u = circumcircle(A, M, E) [color=blue]
v = circumcircle(B, M, C) [color=teal]
D = intersect(u, v, other(M))
q = polygon(A, B, C, D, E)
K = intersect(line(A, D), line(M, E))
L = intersect(line(B, D), line(M, C))
P = intersect(line(E, C), ray(D, rotate(C, D, -angle(A, D, B))))
Q = intersect(line(E, C), ray(D, rotate(E, D, angle(A, D, B))))
s_1 = segment(A, D) [color=blue]
s_2 = segment(M, E) [color=blue]
s_3 = segment(D, P) [color=blue]
s_4 = segment(B, D) [color=teal]
s_5 = segment(M, C) [color=teal]
s_6 = segment(D, Q) [color=teal]
s_7 = segment(E, C) [color=gray]
z = line(K, P) [color=purple]
y = line(L, Q) [color=purple]
x = line(M, D) [color=purple]

claim KP, LQ, MD concurrent
