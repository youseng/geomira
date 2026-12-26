@version 2
@writeup "## IGO 2016 Intermediate P5\n\nLet the circles $\\omega$ and $\\omega'$ intersect in points $A$ and $B$. Tangent to circle $\\omega$ at $A$ intersects $\\omega'$ in $C$ and tangent to circle $\\omega'$ at $A$ intersects $\\omega$ in $D$. Suppose that the internal bisector of $\\angle CAD$ intersects $\\omega$ and $\\omega'$ at $E$ and $F$, respectively, and the external bisector of $\\angle CAD$ intersects $\\omega$ and $\\omega'$ in $X$ and $Y$, respectively.\n\nProve that the perpendicular bisector of $XY$ is tangent to the circumcircle of triangle $BEF$.\n"
@title "IGO 2016 Intermediate P5"
# The internal and external bisectors of a tangent angle

O_1 = (-2, 0) [hidden]
O_2 = (2, 0) [hidden]
A = (-1.6, 3) [label_angle=75, label_dist=11]
ω = circle(O_1, A) [color=blue, label="ω", label_angle=355, label_dist=20]
ω' = circle(O_2, A) [color=teal, label="ω'"]
B = intersect(ω, ω', other(A))
C = intersect(tangent(A, ω), ω', other(A))
D = intersect(tangent(A, ω'), ω, other(A))
s_1 = segment(A, C) [color=blue]
s_2 = segment(A, D) [color=teal]
g = bisector(C, A, D) [color=gray]
h = ext_bisector(C, A, D) [color=gray]
E = intersect(g, ω, other(A)) [label_angle=143, label_dist=16]
F = intersect(g, ω', other(A)) [label_angle=330, label_dist=11]
X = intersect(h, ω, other(A))
Y = intersect(h, ω', other(A))
u = circumcircle(B, E, F) [color=purple]
b = perp_bisector(X, Y) [color=purple]
M = midpoint(X, Y) [hidden]

claim tangent(b, u)
