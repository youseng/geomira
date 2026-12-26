@version 2
@writeup "## Vietnam TST 2026 P3\n\nLet $ABC$ be an acute non-isosceles triangle with altitudes $AD, BE, CF$. From vertex $A$, drop perpendiculars to the lines $EF, FD, DE$, denoted as $X, Y, Z$ respectively. Let the line $BZ$ intersect the circumcircle of triangle $BDY$ again at $P$, and let the line $CY$ intersect the circumcircle of triangle $CDZ$ again at $Q$. Prove that point $X$ has the same power with respect to the two circles $(YFP)$ and $(ZEQ)$.\n"
@title "Vietnam TST 2026 P3"
# Three projections onto the sides of the orthic triangle
# Source: https://nttuan.org/2026/03/26/vietnamtst2026/

B = (-4, 0)
C = (4, 0)
A = (-0.25, 9.5)
abc = polygon(A, B, C)

D = foot(A, line(B, C))
E = foot(B, line(C, A))
F = foot(C, line(A, B)) [label_angle=200, label_dist=12]
ad = segment(A, D) [color=gray]
be = segment(B, E) [color=gray]
cf = segment(C, F) [color=gray]
X = foot(A, line(E, F))
Y = foot(A, line(F, D))
Z = foot(A, line(D, E))
ef = segment(E, F)
dy = segment(D, Y)
dz = segment(D, Z)
ax = segment(A, X) [color=gray, dash=dashed]
ay = segment(A, Y) [color=gray, dash=dashed]
az = segment(A, Z) [color=gray, dash=dashed]
u = circumcircle(B, D, Y) [color=blue, dash=dashed]
v = circumcircle(C, D, Z) [color=teal, dash=dashed]
bz = segment(B, Z) [color=blue]
cy = segment(C, Y) [color=teal]
P = intersect(line(B, Z), u, other(B))
Q = intersect(line(C, Y), v, other(C))
r = circumcircle(Y, F, P) [color=blue]
s = circumcircle(Z, E, Q) [color=teal]

claim X on radical_axis(r, s)
