@version 2
@writeup "## IMO 1986 P4\n\nLet $A$, $B$ be adjacent vertices of a regular $n$-gon ($n\\geq 5$) in the plane having center at $O$. A triangle $XYZ$, which is congruent to and initially coincides with $OAB$, moves in the plane in such a way that $Y$ and $Z$ each trace out the whole boundary of the polygon, $X$ remaining inside the polygon. Find the locus of $X$.\n"
@title "IMO 1986 P4"
# A rigid triangle moving along a regular polygon

# This example uses n = 5. Slide U around the guide to move Y and Z along all five sides.
O = (0, 0) [label_angle=115, label_dist=8]
A = on(circle(O, 4), 234)
B = rotate(A, O, 72)
C = rotate(B, O, 72)
D = rotate(C, O, 72)
E = rotate(D, O, 72)
pentagon = polygon(A, B, C, D, E)
initial = polygon(O, A, B) [color=gray, dash=dashed]
guide = circle(O, 5.2) [color=gray, dash=dotted]
U = on(guide, 264) [color=purple]
r = ray(O, U) [hidden]
s = dist(A, B)
Y = otherwise(intersect(r, segment(A, B)), otherwise(intersect(r, segment(B, C)), otherwise(intersect(r, segment(C, D)), otherwise(intersect(r, segment(D, E)), intersect(r, segment(E, A))))))
Z = otherwise(intersect(circle(intersect(r, segment(A, B)), s), segment(B, C), near(C)), otherwise(intersect(circle(intersect(r, segment(B, C)), s), segment(C, D), near(D)), otherwise(intersect(circle(intersect(r, segment(C, D)), s), segment(D, E), near(E)), otherwise(intersect(circle(intersect(r, segment(D, E)), s), segment(E, A), near(A)), intersect(circle(intersect(r, segment(E, A)), s), segment(A, B), near(B))))))
uy = segment(U, Y) [color=gray, dash=dashed]
X = spiral(O, A, B, Y, Z)
moving = polygon(X, Y, Z) [color=blue, width=2]
