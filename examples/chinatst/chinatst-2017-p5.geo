@version 2
@writeup "## China TST 2017 P5\n\nIn the non-isosceles triangle $ABC$, $D$ is the midpoint of side $BC$, $E$ is the midpoint of side $CA$, $F$ is the midpoint of side $AB$. The line (different from line $BC$) that is tangent to the inscribed circle of triangle $ABC$ and passing through point $D$ intersects line $EF$ at $X$. Define $Y,Z$ similarly. Prove that $X,Y,Z$ are collinear.\n"
@title "China TST 2017 P5"
# Three tangents from the midpoints of the sides
# Source: https://artofproblemsolving.com/community/c6h1397197p7805816
# Test 1, Day 2, Problem 5.

@layer medial
A = (0.84, 5.28)
B = (-4, 0)
C = (4, 0)
abc = polygon(A, B, C)
D = midpoint(B, C)
E = midpoint(C, A)
F = midpoint(A, B)
I = incenter(A, B, C) [hidden]
u = incircle(A, B, C) [color=blue]
X = intersect(line(D, reflect(B, line(I, D))), line(E, F)) [color=purple]
Y = intersect(line(E, reflect(C, line(I, E))), line(F, D)) [color=purple]
Z = intersect(line(F, reflect(A, line(I, F))), line(D, E)) [color=purple, label_angle=250]
dx = segment(D, X) [color=teal, width=2]
ey = segment(E, Y) [color=teal, width=2]
fz = segment(F, Z) [color=teal, width=2]
ex = segment(E, X) [color=gray, dash=dashed, layers=medial]
fy = segment(F, Y) [color=gray, dash=dashed, layers=medial]
ez = segment(E, Z) [color=gray, dash=dashed, layers=medial]

claim collinear(X, Y, Z)
