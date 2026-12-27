@version 2
@writeup "## IGO 2021 Elementary P3\n\nAs shown in the following figure, a heart is a shape consist of three semicircles with diameters $AB$, $BC$ and $AC$ such that $B$ is midpoint of the segment $AC$. A heart $\\omega$ is given. Call a pair $(P, P')$ bisector if $P$ and $P'$ lie on $\\omega$ and bisect its perimeter. Let $(P, P')$ and $(Q,Q')$ be bisector pairs. Tangents at points $P, P', Q$, and $Q'$ to $\\omega$ construct a convex quadrilateral $XYZT$. If the quadrilateral $XYZT$ is inscribed in a circle, find the angle between lines $PP'$ and $QQ'$.\n"
@title "IGO 2021 Elementary P3"
# Same upper semicircle
# Keep P and Q in the lower right quarter. Check convexity and cyclicity. Some tangent contacts lie on extensions.

A = (-2, 0) [label_angle=165, label_dist=9]
C = (2, 0) [label_angle=145, label_dist=11]
B = midpoint(A, C) [label_angle=272, label_dist=11]
D = midpoint(A, B) [hidden]
E = midpoint(B, C) [hidden]
ac = segment(A, C) [color=gray, dash=dashed]
u = arc(A, rotate(B, D, 90), B) [color=purple, width=2]
v = arc(B, rotate(C, E, 90), C) [color=purple, width=2]
ω = arc(A, rotate(C, B, -90), C) [color=purple, width=2, label="ω"]
P = on(ω, 357)
# The same-lobe case in the booklet. The tangent lines are used in full.
Q = on(ω, 297)
P' = intersect(u, line(P, B), other(B)) [label_angle=0, label_dist=9]
Q' = intersect(u, line(Q, B), other(B))
p = segment(P, P') [color=teal]
q = segment(Q, Q') [color=teal]
a = tangent(P', u) [color=gray, dash=dashed, opacity=0.6]
b = tangent(Q', u) [color=gray, dash=dashed, opacity=0.6]
c = tangent(P, ω) [color=gray, dash=dashed, opacity=0.6]
d = tangent(Q, ω) [color=gray, dash=dashed, opacity=0.6]
X = intersect(a, b)
Y = intersect(a, d)
Z = intersect(d, c)
T = intersect(c, b) [label_angle=0, label_dist=9]
quad = polygon(X, Y, Z, T)
g = circumcircle(X, Y, Z) [color=blue]

assume convex(X, Y, Z, T)
claim T on g
