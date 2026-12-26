@version 2
@writeup "## IGO 2021 Advanced P3\n\nConsider a triangle $ABC$ with altitudes $AD, BE$, and $CF$, and orthocenter $H$. Let the perpendicular line from $H$ to $EF$ intersects $EF, AB$ and $AC$ at $P, T$ and $L$, respectively. Point $K$ lies on the side $BC$ such that $BD=KC$. Let $\\omega$ be a circle that passes through $H$ and $P$, that is tangent to $AH$. Prove that circumcircle of triangle $ATL$ and $\\omega$ are tangent, and $KH$ passes through the tangency point.\n"
@title "IGO 2021 Advanced P3"
# A perpendicular through the orthocenter and two tangent circles

B = (-4, 0)
C = (4, 0)
A = (-0.9, 5.7)
abc = polygon(A, B, C)
D = foot(A, line(B, C))
E = foot(B, line(A, C))
F = foot(C, line(A, B))
ad = segment(A, D) [color=gray]
be = segment(B, E) [color=gray]
cf = segment(C, F) [color=gray]
H = orthocenter(A, B, C) [label_angle=10, label_dist=16]
ef = segment(E, F) [color=gray]
P = foot(H, ef) [label_angle=155, label_dist=17]
r = mark_right(F, P, H)
hp = line(H, P) [color=teal]
T = intersect(hp, line(A, B))
L = intersect(hp, line(A, C))
al = segment(A, L)
K = reflect(D, midpoint(B, C))
U = intersect(perp(H, ad), perp_bisector(H, P)) [hidden]
ω = circle(U, H) [color=blue, label="ω", label_angle=177, label_dist=56]
u = circumcircle(A, T, L) [color=purple]
kh = line(K, H)
W = intersect(ω, line(U, center(u)), near(center(u)))

claim tangent(u, ω)
claim on(W, kh)
