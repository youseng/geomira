@version 2
@writeup "## USA TSTST 2018 P5\n\nLet $ABC$ be an acute triangle with circumcircle $\\omega$, and let $H$ be the foot of the altitude from $A$ to $\\overline{BC}$. Let $P$ and $Q$ be the points on $\\omega$ with $PA=PH$ and $QA=QH$. The tangent to $\\omega$ at $P$ intersects lines $AC$ and $AB$ at $E_1$ and $F_1$ respectively; the tangent to $\\omega$ at $Q$ intersects lines $AC$ and $AB$ at $E_2$ and $F_2$ respectively. Show that the circumcircles of $\\triangle AE_1F_1$ and $\\triangle AE_2F_2$ are congruent, and the line through their centers is parallel to the tangent to $\\omega$ at $A$.\n"
@title "USA TSTST 2018 P5"
# Tangents at the endpoints of a chord bisecting an altitude
# Source: https://web.evanchen.cc/exams/TSTST-2018.pdf

A = (-0.5, 6) [label_angle=160, label_dist=12]
B = (-4, 0) [label_angle=265, label_dist=12]
C = (4, 0) [label_angle=160, label_dist=16]
abc = polygon(A, B, C)
ω = circumcircle(A, B, C) [color=gray, label="ω", label_angle=180, label_dist=9]
O = center(ω) [hidden]
H = foot(A, B, C)
ah = segment(A, H) [color=gray]
P = intersect(ω, perp_bisector(A, H), along(+))
Q = intersect(ω, perp_bisector(A, H), other(P)) [label_angle=205, label_dist=10]
pq = segment(P, Q) [color=gray, dash=dashed]
u_1 = tangent(P, ω) [color=teal]
u_2 = tangent(Q, ω) [color=blue]
E_1 = intersect(u_1, line(A, C))
F_1 = intersect(u_1, line(A, B))
E_2 = intersect(u_2, line(A, C))
F_2 = intersect(u_2, line(A, B))
ee = segment(E_1, E_2)
ff = segment(F_1, F_2)
u = circumcircle(A, E_1, F_1) [color=teal]
v = circumcircle(A, E_2, F_2) [color=blue]
U = center(u)
V = center(v)
uv = line(U, V) [color=purple]
t = tangent(A, ω) [color=purple]

claim UA = VA
claim parallel(UV, t)
