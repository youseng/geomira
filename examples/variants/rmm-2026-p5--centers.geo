@version 2
@writeup "## RMM 2026 P5\n\nLet $ABC$ be a triangle with $AB < AC$, let $O$ be its circumcentre and let $XYZT$ be a parallelogram inside triangle $ABC$ such that\n\n$$\\angle AXB = \\angle AZC, \\angle AZB = \\angle AXC,$$\n\n$$\\angle AYB = \\angle ATC, \\angle ATB = \\angle AYC.$$\n\nProve that the diagonals $XZ$ and $YT$ of the parallelogram intersect on the circumcircle of $BOC$.\n"
@title "RMM 2026 P5"
# Independent circle centers
# Slide both points on the perpendicular bisector of BC. Keep different centers, interior points and the four given angles. Retain AB < AC.

A = (-5.7, 8.7)
B = (-5, 0)
C = (5, 0)
abc = polygon(A, B, C)
O = circumcenter(A, B, C)
# Two independent centres of circles through B and C.
base = parallel(A, line(B, C)) [hidden]
axis = perp_bisector(B, C) [hidden]
J = intersect(base, axis) [hidden]
G_1 = on(axis, 0.08) [label="", width=2]
G_2 = on(axis, 0.004) [label="", width=2]
m = dist(A, J)
a_1 = dist(A, G_1)
a_2 = dist(A, G_2)
b_1 = dist(B, G_1)
b_2 = dist(B, G_2)
E_1 = divide(A, J, (a_1*a_1-b_1*b_1)/(2*m*m)) [hidden]
E_2 = divide(A, J, (a_2*a_2-b_2*b_2)/(2*m*m)) [hidden]
M = intersect(diameter_circle(G_1, E_1), diameter_circle(G_2, E_2), other(J)) [color=purple]
X = intersect(circle(G_1, B), line(E_1, M), far_from(E_1)) [color=teal, label_angle=180]
Y = intersect(circle(G_2, B), line(E_2, M), far_from(E_2)) [color=blue]
Z = intersect(circle(G_1, B), line(E_1, M), other(X)) [color=teal]
T = intersect(circle(G_2, B), line(E_2, M), other(Y)) [color=blue]
q = polygon(X, Y, Z, T) [color=purple]
s_1 = segment(X, Z) [color=teal, dash=dashed]
s_2 = segment(Y, T) [color=blue, dash=dashed]
ω = circumcircle(B, O, C) [color=gray]

claim M on ω
