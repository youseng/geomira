@version 2
@writeup "## IMO 1994 P2\n\n$ABC$ is an isosceles triangle with $AB=AC$. Suppose that\n\n1. $M$ is the midpoint of $BC$ and $O$ is the point on the line $AM$ such that $OB$ is perpendicular to $AB$;\n\n2. $Q$ is an arbitrary point on the segment $BC$ different from $B$ and $C$;\n\n3. $E$ lies on the line $AB$ and $F$ lies on the line $AC$ such that $E$, $Q$, $F$ are distinct and collinear.\n\nProve that $OQ$ is perpendicular to $EF$ if and only if $QE=QF$.\n"
@title "IMO 1994 P2"
# A variable transversal through the base of an isosceles triangle

B = (-4, 0)
C = (4, 0)
M = midpoint(B, C) [label_angle=220, label_dist=9]
A = on(perp_bisector(B, C), 3/4)
abc = polygon(A, B, C)
O = intersect(line(A, M), perp(B, line(A, B)))
ao = segment(A, O) [color=gray, dash=dashed]
bo = segment(B, O)
p = mark_right(A, B, O)
Q = on(segment(B, C), 3/8)
oq = segment(O, Q) [color=teal]
# Slide E along AB to turn the transversal about Q.
E = on(line(A, B), 5/4)
be = segment(B, E)
F = intersect(line(E, Q), line(A, C))
ef = line(E, F) [color=blue]
