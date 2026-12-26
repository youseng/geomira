@version 2
@writeup "## IGO 2020 Intermediate P3\n\nIn acute-angled triangle $\\triangle ABC$ ($AC > AB$), point $H$ is the orthocenter and point $M$ is the midpoint of the segment $BC$. The median $AM$ intersects the circumcircle of triangle $\\triangle ABC$ at $X$. The line $CH$ intersects the perpendicular bisector of $BC$ at $E$ and the circumcircle of the triangle $\\triangle ABC$ again at $F$. Point $J$ lies on circle $\\omega$, passing through $X$, $E$, and $F$, such that $BCHJ$ is a trapezoid ($CB \\parallel HJ$). Prove that $JB$ and $EM$ meet on $\\omega$.\n"
@title "IGO 2020 Intermediate P3"
# A trapezoid determined by a circle through three intersections

B = (-4, 0)
C = (4, 0)
A = (-1.7, 5.2)
abc = polygon(A, B, C)
H = orthocenter(A, B, C)
M = midpoint(B, C) [label_angle=225]
u = circumcircle(A, B, C) [color=blue]
X = intersect(line(A, M), u, other(A))
ax = segment(A, X) [color=blue]
l = perp_bisector(B, C) [color=gray]
E = intersect(l, line(C, H))
F = intersect(u, line(C, H), other(C))
cf = segment(C, F) [color=gray]
ω = circumcircle(X, E, F) [color=teal, label="ω", label_angle=105, label_dist=11]
J = intersect(ω, parallel(H, line(B, C)), along(-))
quad = polygon(B, C, H, J) [color=purple]
jb = line(J, B) [color=purple]
T = intersect(jb, l)

claim on(T, ω)
