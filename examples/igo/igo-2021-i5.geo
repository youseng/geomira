@version 2
@writeup "## IGO 2021 Intermediate P5\n\nConsider a convex pentagon $ABCDE$ and a variable point $X$ on its side $CD$. Suppose that points $K, L$ lie on the segment $AX$ such that $AB = BK$ and $AE = EL$ and that the circumcircles of triangles $CXK$ and $DXL$ intersect for the second time at $Y$. As $X$ varies, prove that all such lines $XY$ pass through a fixed point, or they are all parallel.\n"
@title "IGO 2021 Intermediate P5"
# A moving point on a pentagon and two circumcircles

A = (0, 4)
B = (-2.4, 2.6)
C = (-3, -3)
D = (4, -4)
E = (3.1, 2.1)
pentagon = polygon(A, B, C, D, E)
X = on(segment(C, D), 3/5) [label_angle=290, label_dist=19]
ax = segment(A, X)
K = intersect(ax, circle(B, A), other(A))
L = intersect(ax, circle(E, A), other(A))
bk = segment(B, K) [color=blue]
el = segment(E, L) [color=teal]
a = mark_segment(A, B) [color=blue]
b = mark_segment(B, K) [color=blue]
c = mark_segment(A, E, 2) [color=teal]
d = mark_segment(E, L, 2) [color=teal]
u = circumcircle(C, X, K) [color=blue]
v = circumcircle(D, X, L) [color=teal]
Y = intersect(u, v, other(X))
xy = line(X, Y) [color=purple]
# Slide X along CD to vary the two circles.
