@version 2
@writeup "## IMO 2001 P1\n\nLet $ABC$ be an acute-angled triangle with circumcentre $O$. Let $P$ on $BC$ be the foot of the altitude from $A$.\n\nSuppose that $\\angle BCA \\geq \\angle ABC + 30^\\circ$.\n\nProve that $\\angle CAB + \\angle COP < 90^\\circ$.\n"
@title "IMO 2001 P1"
# An altitude foot and the circumcentre of an acute triangle
# Choose 30° ≤ δ < 90° and 0 < t < 1 for an acute triangle.

B = (-4, 0)
C = (4, 0)
# Use 30° ≤ δ < 90° and 0 < t < 1. Then C−B = δ and all angles are acute.
δ = param(30, 90, 33)
t = param(0, 1, 25/57)
β = (90-δ)*(1+t)/2
A = intersect(rotate(ray(B, C), B, β), rotate(ray(C, B), C, -β - δ))
abc = polygon(A, B, C)
O = circumcenter(A, B, C)
ω = circle(O, A) [color=gray]
P = foot(A, B, C)
ap = segment(A, P) [color=teal]
op = segment(O, P) [color=blue]
oc = segment(O, C) [color=blue]
r = mark_right(A, P, C)
a = mark_angle(C, A, B) [color=teal]
o = mark_angle(C, O, P) [color=blue]

margin = 90 - angle(C,A,B) - angle(C,O,P)
