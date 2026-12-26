@version 2
@writeup "## APMO 2017 P2\n\nLet $ABC$ be a triangle with $AB<AC$. Let $D$ be the intersection point of the internal bisector of angle $BAC$ and the circumcircle of $ABC$. Let $Z$ be the intersection point of the perpendicular bisector of $AC$ with the external bisector of angle $\\angle BAC$. Prove that the midpoint of the segment $AB$ lies on the circumcircle of triangle $ADZ$.\n"
@title "APMO 2017 P2"
# The internal and external bisectors at a vertex

A = (-2, 5)
B = (-4, 0)
C = (4, 0)
abc = polygon(A, B, C)
ω = circumcircle(A, B, C) [color=blue]
D = intersect(bisector(B, A, C), ω, other(A))
s_1 = segment(A, D) [color=teal]
h = perp_bisector(A, C) [color=gray, dash=dashed]
g = ext_bisector(B, A, C) [color=teal]
Z = intersect(h, g)
M = midpoint(A, B)
u = circumcircle(A, D, Z) [color=purple]

claim M on u
