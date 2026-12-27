@version 2
@writeup "## ISL 2018 G5\n\nLet $ABC$ be a triangle with circumcircle $\\omega$ and incentre $I$. A line $\\ell$ intersects the lines $AI$, $BI$, and $CI$ at points $D$, $E$, and $F$, respectively, distinct from the points $A$, $B$, $C$, and $I$. The perpendicular bisectors $x$, $y$, and $z$ of the segments $AD$, $BE$, and $CF$, respectively determine a triangle $\\Theta$.\n\nShow that the circumcircle of the triangle $\\Theta$ is tangent to $\\omega$.\n"
@title "ISL 2018 G5"
# A transversal of the three angle bisectors

A = (1, 6)
B = (-4, 0)
C = (4, 0)
abc = polygon(A, B, C)
I = incenter(A, B, C)
ω = circumcircle(A, B, C) [color=blue, label="ω"]
D = on(line(A, I), 1/2)
E = on(line(B, I), 1/3)
m = line(D, E) [color=gray, label="ℓ", label_angle=0, label_dist=9]
F = intersect(m, line(C, I))
s_1 = segment(A, D) [color=gray, dash=dashed]
s_2 = segment(B, E) [color=gray, dash=dashed]
s_3 = segment(C, F) [color=gray, dash=dashed]
s_4 = segment(A, I) [color=gray, dash=dashed]
s_5 = segment(B, I) [color=gray, dash=dashed]
s_6 = segment(C, I) [color=gray, dash=dashed]
x = perp_bisector(A, D) [color=teal]
y = perp_bisector(B, E) [color=teal]
z = perp_bisector(C, F) [color=teal]
X = intersect(y, z)
Y = intersect(z, x)
Z = intersect(x, y)
u = circumcircle(X, Y, Z) [color=purple]

claim tangent(u, ω)
