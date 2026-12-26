@version 2
@writeup "## IGO 2016 Advanced P1\n\nLet the circles $\\omega$ and $\\omega'$ intersect in $A$ and $B$. Tangent to circle $\\omega$ at $A$ intersects $\\omega'$ in $C$ and tangent to circle $\\omega'$ at $A$ intersects $\\omega$ in $D$. Suppose that the segment $CD$ intersects $\\omega$ and $\\omega'$ in $E$ and $F$, respectively (assume that $E$ is between $F$ and $C$). The perpendicular to $AC$ from $E$ intersects $\\omega'$ in point $P$ and perpendicular to $AD$ from $F$ intersects $\\omega$ in point $Q$ (The points $A, P$ and $Q$ lie on the same side of the line $CD$). Prove that the points $A, P$ and $Q$ are collinear.\n"
@title "IGO 2016 Advanced P1"
# A common secant and perpendiculars to two tangents

O_1 = (-2, 0) [hidden]
O_2 = (2, 0) [hidden]
A = (-0.5, -3.3)
ω = circle(O_1, A) [color=blue, label="ω"]
ω' = circle(O_2, A) [color=teal, label="ω'"]
B = intersect(ω, ω', other(A))
C = intersect(tangent(A, ω), ω', other(A))
D = intersect(tangent(A, ω'), ω, other(A))
s_1 = segment(A, C) [color=blue]
s_2 = segment(A, D) [color=teal]
s_3 = segment(C, D)
E = intersect(s_3, ω, other(D))
F = intersect(s_3, ω', other(C))
P = intersect(perp(E, s_1), ω', same_side(A, line(C, D)))
Q = intersect(perp(F, s_2), ω, same_side(A, line(C, D)))
s_4 = segment(E, P) [color=gray]
s_5 = segment(F, Q) [color=gray]
s_6 = segment(P, Q) [color=purple]

claim collinear(A, P, Q)
