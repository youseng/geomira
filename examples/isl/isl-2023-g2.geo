@version 2
@writeup "## ISL 2023 G2\n\nLet $ABC$ be a triangle with $AC>BC$. Let $\\omega$ be the circumcircle of triangle $ABC$ and let $r$ be the radius of $\\omega$. Point $P$ lies on segment $AC$ such that $BC=CP$ and point $S$ is the foot of the perpendicular from $P$ to line $AB$. Let ray $BP$ intersect $\\omega$ again at $D$ and let $Q$ lie on line $SP$ such that $PQ=r$ and $S,P,Q$ lie on the line in that order. Finally, let the line perpendicular to $CQ$ from $A$ intersect the line perpendicular to $DQ$ from $B$ at $E$.\n\nProve that $E$ lies on $\\omega$.\n"
@title "ISL 2023 G2"
# A radius laid off on a perpendicular

A = (-2, 9)
B = (-4, 0)
C = (4, 0)
abc = polygon(A, B, C)
ω = circumcircle(A, B, C) [color=blue, label="ω"]
P = intersect(segment(A, C), circle(C, B), near(A))
S = foot(P, A, B)
D = intersect(ray(B, P), ω, other(B))
Q = intersect(line(S, P), circle(P, radius(ω)), far_from(S))
s_1 = segment(B, D) [color=teal]
s_2 = segment(S, Q) [color=teal]
s_3 = segment(C, Q) [color=gray]
s_4 = segment(D, Q) [color=gray]
E = intersect(perp(A, line(C, Q)), perp(B, line(D, Q)))
s_5 = segment(A, E) [color=purple]
s_6 = segment(B, E) [color=purple]

claim E on ω
