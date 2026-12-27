@version 2
@writeup "## IMO 1986 P4\n\nLet $A$, $B$ be adjacent vertices of a regular $n$-gon ($n\\geq 5$) in the plane having center at $O$. A triangle $XYZ$, which is congruent to and initially coincides with $OAB$, moves in the plane in such a way that $Y$ and $Z$ each trace out the whole boundary of the polygon, $X$ remaining inside the polygon. Find the locus of $X$.\n"
@title "IMO 1986 P4"
# Variable polygon size
# Set an integer n ≥ 5 in Text. Slide U round the circle from OA. The grey boundary is a sampled trace.

O = (0, 0) [label_angle=0, label_dist=8]
A = on(circle(O, 4), 234)
n = 6
B = rotate(A, O, 360/n)
initial = polygon(O, A, B) [color=gray, dash=dashed]
guide = circle(O, 5.2) [color=gray, dash=dotted]
U = on(guide, 264) [color=purple]
r = ray(O, U) [hidden]
s = dist(A, B)
# V follows U on the circumcircle. The directed angle to the chord midpoint is
# half the turn from A, with 90° at the antipode. Remove whole side steps.
V = intersect(r, circle(O, A), near(U)) [hidden]
halfTurn = otherwise(dangle(A, O, midpoint(A, V)), 90)
offset = 2*dangle(A, O, rotate(A, O, n*halfTurn))/n
J = rotate(V, O, -offset) [hidden]
K = rotate(J, O, 360/n) [hidden]
L = rotate(K, O, 360/n) [hidden]
Y = intersect(r, segment(J, K))
Z = intersect(circle(Y, s), segment(K, L), near(L))
# Only the outline is sampled. The active sides and the three moving vertices are exact cuts.
boundary = trace(Y, U) [color=gray]
side_1 = segment(J, K) [color=teal]
side_2 = segment(K, L) [color=teal]
uy = segment(U, Y) [color=gray, dash=dashed]
X = spiral(O, A, B, Y, Z)
moving = polygon(X, Y, Z) [color=blue, width=2]
