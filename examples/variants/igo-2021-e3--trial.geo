@version 2
@writeup "## IGO 2021 Elementary P3\n\nAs shown in the following figure, a heart is a shape consist of three semicircles with diameters $AB$, $BC$ and $AC$ such that $B$ is midpoint of the segment $AC$. A heart $\\omega$ is given. Call a pair $(P, P')$ bisector if $P$ and $P'$ lie on $\\omega$ and bisect its perimeter. Let $(P, P')$ and $(Q,Q')$ be bisector pairs. Tangents at points $P, P', Q$, and $Q'$ to $\\omega$ construct a convex quadrilateral $XYZT$. If the quadrilateral $XYZT$ is inscribed in a circle, find the angle between lines $PP'$ and $QQ'$.\n"
@title "IGO 2021 Elementary P3"
# Different upper semicircles
# Keep P in the lower right quarter and Q in the lower left. Check convexity and T on the circle after moving either point.

A = (-2, 0)
C = (2, 0) [label_angle=145, label_dist=11]
B = midpoint(A, C) [label_angle=272, label_dist=11]
D = midpoint(A, B) [hidden]
E = midpoint(B, C) [hidden]
ac = segment(A, C) [color=gray, dash=dashed]
u = arc(A, rotate(B, D, 90), B) [color=purple, width=2]
v = arc(B, rotate(C, E, 90), C) [color=purple, width=2]
ω = arc(A, rotate(C, B, -90), C) [color=purple, width=2, label="ω"]
P = on(ω, 335)
# Trial on opposite upper semicircles. Keep P in the lower right quarter
# and Q in the lower left quarter. Check convexity and cyclicity after moving.
Q = on(ω, 215)
P' = intersect(u, line(P, B), other(B)) [label_angle=295, label_dist=11]
Q' = intersect(v, line(Q, B), other(B))
p = segment(P, P') [color=teal]
q = segment(Q, Q') [color=teal]
a = tangent(P', u) [hidden]
b = tangent(Q', v) [hidden]
c = tangent(P, ω) [hidden]
d = tangent(Q, ω) [hidden]
X = intersect(a, b)
Y = intersect(a, d)
Z = intersect(d, c)
T = intersect(c, b)
quad = polygon(X, Y, Z, T)
g = circumcircle(X, Y, Z) [color=blue]

assume convex(X, Y, Z, T)
claim T on g
