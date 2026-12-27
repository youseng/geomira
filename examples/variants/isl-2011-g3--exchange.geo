@version 2
@writeup "## ISL 2011 G3\n\nLet $ABCD$ be a convex quadrilateral whose sides $AD$ and $BC$ are not parallel. Suppose that the circles with diameters $AB$ and $CD$ meet at points $E$ and $F$ inside the quadrilateral. Let $\\omega_E$ be the circle through the feet of the perpendiculars from $E$ to the lines $AB$, $BC$, and $CD$. Let $\\omega_F$ be the circle through the feet of the perpendiculars from $F$ to the lines $CD$, $DA$, and $AB$.\n\nProve that the midpoint of the segment $EF$ lies on the line through the two intersection points of $\\omega_E$ and $\\omega_F$.\n"
@title "ISL 2011 G3"
# Exchange E and F
# Keep both diameter cuts inside the convex quadrilateral. Each circle still uses its specified three feet.

A = (-4, 0) [label_angle=165, label_dist=9]
B = (4, 0) [label_angle=0, label_dist=9]
C = (5.8, 6.8)
D = (-5.5, 7.3)
q = polygon(A, B, C, D)
u = diameter_circle(A, B) [color=gray]
v = diameter_circle(C, D) [color=gray]
E = intersect(u, v, orient(+))
F = intersect(u, v, other(E))
X_1 = foot(E, A, B)
X_2 = foot(E, B, C) [label_angle=30, label_dist=9]
X_3 = foot(E, C, D)
Y_1 = foot(F, C, D)
Y_2 = foot(F, D, A) [label_angle=120, label_dist=9]
Y_3 = foot(F, A, B)
s_1 = segment(E, X_1) [color=blue, dash=dashed]
s_2 = segment(E, X_2) [color=blue, dash=dashed]
s_3 = segment(E, X_3) [color=blue, dash=dashed]
s_4 = segment(F, Y_1) [color=teal, dash=dashed]
s_5 = segment(F, Y_2) [color=teal, dash=dashed]
s_6 = segment(F, Y_3) [color=teal, dash=dashed]
ω_E = circumcircle(X_1, X_2, X_3) [color=blue]
ω_F = circumcircle(Y_1, Y_2, Y_3) [color=teal]
# Keep E and F interior and require distinct common chord endpoints.
l = radical_axis(ω_E, ω_F) [color=purple]
P = intersect(l, ω_E, along(+))
Q = intersect(l, ω_E, along(-))
M = midpoint(E, F)

claim M, P, Q collinear
