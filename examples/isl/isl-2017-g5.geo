@version 2
@writeup "## ISL 2017 G5\n\nLet $ABCC_1B_1A_1$ be a convex hexagon such that $AB=BC$, and suppose that the line segments $AA_1$, $BB_1$, and $CC_1$ have the same perpendicular bisector. Let the diagonals $AC_1$ and $A_1C$ meet at $D$, and denote by $\\omega$ the circle $ABC$. Let $\\omega$ intersect the circle $A_1BC_1$ again at $E\\ne B$.\n\nProve that the lines $BB_1$ and $DE$ intersect on $\\omega$.\n"
@title "ISL 2017 G5"
# A hexagon with a common perpendicular bisector

A = (-5, 1)
B = (-1, 4)
C = on(circle(B, A), -31)
m = line((-5, 0), (5, 0)) [color=gray, dash=dashed]
A_1 = reflect(A, m)
B_1 = reflect(B, m)
C_1 = reflect(C, m)
q = polygon(A, B, C, C_1, B_1, A_1)
D = intersect(line(A, C_1), line(A_1, C))
s_1 = segment(A, C_1) [color=gray]
s_2 = segment(A_1, C) [color=gray]
ω = circumcircle(A, B, C) [color=blue, label="ω"]
u = circumcircle(A_1, B, C_1) [color=teal]
E = intersect(ω, u, other(B))
x = line(B, B_1) [color=purple]
y = line(D, E) [color=purple]

claim on(intersect(BB_1, DE), ω)
