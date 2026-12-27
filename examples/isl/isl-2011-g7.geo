@version 2
@writeup "## ISL 2011 G7\n\nLet $ABCDEF$ be a convex hexagon all of whose sides are tangent to a circle $\\omega$ with center $O$. Suppose that the circumcircle of triangle $ACE$ is concentric with $\\omega$. Let $J$ be the foot of the perpendicular from $B$ to $CD$. Suppose that the perpendicular from $B$ to $DF$ intersects the line $EO$ at a point $K$. Let $L$ be the foot of the perpendicular from $K$ to $DE$.\n\nProve that $DJ=DL$.\n"
@title "ISL 2011 G7"
# A circumscribed hexagon and concentric circles
# Adjust the inner radius with U on the open segment OA. Keep the hexagon convex and tangent on all six sides.

O = (0, 0)
w = circle(O, 5) [color=gray, dash=dashed]
A = on(w, 140)
C = on(w, 280)
E = on(w, 8)
U = on(segment(O, A), 22/25) [color=gray]
ω = circle(O, U) [color=teal, label="ω"]
B = intersect(tangent_from(A, ω, orient(-)), tangent_from(C, ω, orient(+)))
D = intersect(tangent_from(C, ω, orient(-)), tangent_from(E, ω, orient(+)))
F = intersect(tangent_from(E, ω, orient(-)), tangent_from(A, ω, orient(+)))
q = polygon(A, B, C, D, E, F)
J = foot(B, C, D)
K = intersect(perp(B, line(D, F)), line(E, O))
L = foot(K, D, E)
s_1 = segment(D, F) [color=gray, dash=dashed]
s_2 = segment(E, K) [color=gray, dash=dashed]
s_3 = segment(C, J) [color=gray, dash=dashed]
s_4 = segment(E, L) [color=gray, dash=dashed]
s_5 = segment(B, J) [color=blue]
s_6 = segment(B, K) [color=blue]
s_7 = segment(K, L) [color=blue]

claim DJ = DL
