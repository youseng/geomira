@version 2
@writeup "## USAMO 2019 P2\n\nLet $ABCD$ be a cyclic quadrilateral satisfying $AD^2 + BC^2 = AB^2$. The diagonals of $ABCD$ intersect at $E$. Let $P$ be a point on side $\\overline{AB}$ satisfying $\\angle APD = \\angle BPC$. Show that line $PE$ bisects $\\overline{CD}$.\n"
@title "USAMO 2019 P2"
# A cyclic quadrilateral with a sum of two squared side lengths
# Use K on the diameter circle of AB and allow O to slide on its perpendicular bisector. Require nonzero chords, convex order and P interior.
# Source: https://web.evanchen.cc/exams/USAMO-2019-notes.pdf#page=2

A = (-4, 0)
B = (4, 0)
O = on(perp_bisector(A, B), 11/32) [label="", color=gray]
w = circle(O, A) [color=gray]
K = on(diameter_circle(A, B), 103) [label="", color=gray]
C = intersect(w, circle(B, K), same_side(O, line(A, B)))
D = intersect(w, circle(A, K), same_side(O, line(A, B)))
q = polygon(A, B, C, D)
ac = segment(A, C) [color=gray]
bd = segment(B, D) [color=gray]
E = intersect(ac, bd) [label_angle=60, label_dist=9]
P = intersect(segment(A, B), line(C, reflect(D, line(A, B))))
pd = segment(P, D) [color=teal]
pc = segment(P, C) [color=teal]
a = mark_angle(A, P, D) [color=teal]
b = mark_angle(B, P, C) [color=teal]
pe = line(P, E) [color=purple]
M = midpoint(C, D)

claim M on pe
