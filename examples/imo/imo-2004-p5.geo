@version 2
@writeup "## IMO 2004 P5\n\nIn a convex quadrilateral $ABCD$ the diagonal $BD$ does not bisect the angles $ABC$ and $CDA$. The point $P$ lies inside $ABCD$ and satisfies\n\n$$\n\\angle PBC = \\angle DBA \\quad \\text{and} \\quad \\angle PDC = \\angle BDA.\n$$\n\nProve that $ABCD$ is a cyclic quadrilateral if and only if $AP = CP$.\n"
@title "IMO 2004 P5"
# Two pairs of equal angles in a convex quadrilateral
# Drag D near the circle to compare the two conditions.

A = (-3, 4)
B = (-4, -3)
C = (1.4, -4.8)
D = (5, 0)
q = polygon(A, B, C, D)
bd = segment(B, D) [color=gray]
b = reflect(line(B, D), bisector(A, B, C)) [hidden]
d = reflect(line(D, B), bisector(C, D, A)) [hidden]
P = intersect(b, d)
bp = segment(B, P) [color=blue]
dp = segment(D, P) [color=teal]
ap = segment(A, P) [color=purple]
cp = segment(C, P) [color=purple]
u = mark_angle(P, B, C) [color=blue]
v = mark_angle(D, B, A) [color=blue]
w = mark_angle(P, D, C, 2) [color=teal]
z = mark_angle(B, D, A, 2) [color=teal]
ω = circumcircle(A, B, C) [color=gray, dash=dashed]
