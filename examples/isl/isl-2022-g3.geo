@version 2
@writeup "## ISL 2022 G3\n\nLet $ABCD$ be a cyclic quadrilateral. Assume that the points $Q$, $A$, $B$, $P$ are collinear in this order, in such a way that the line $AC$ is tangent to the circle $ADQ$, and the line $BD$ is tangent to the circle $BCP$. Let $M$ and $N$ be the midpoints of $BC$ and $AD$, respectively.\n\nProve that the following three lines are concurrent: line $CD$, the tangent of circle $ANQ$ at point $A$, and the tangent to circle $BMP$ at point $B$.\n"
@title "ISL 2022 G3"
# Tangents at the endpoints of a chord

O = (0, 0) [hidden]
w = circle(O, 5) [color=gray]
A = on(w, 220)
B = on(w, 308)
C = on(w, 19)
D = on(w, 132)
q = polygon(A, B, C, D)
M = midpoint(B, C)
N = midpoint(A, D)
u = circle(intersect(perp(N, line(A, D)), perp(A, line(A, C))), A) [color=blue, dash=dashed]
v = circle(intersect(perp(M, line(B, C)), perp(B, line(B, D))), B) [color=teal, dash=dashed]
h_0 = line(A, B) [hidden]
Q = intersect(h_0, u, other(A))
P = intersect(h_0, v, other(B))
s_1 = segment(Q, P) [color=gray]
s_2 = segment(A, C) [color=gray]
s_3 = segment(B, D) [color=gray]
a = circumcircle(A, N, Q) [color=blue]
b = circumcircle(B, M, P) [color=teal]
x = tangent(A, a) [color=blue]
y = tangent(B, b) [color=teal]
z = line(C, D) [color=gray]

claim CD, x, y concurrent
