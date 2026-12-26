@version 2
@writeup "## IGO 2026 Advanced P3\n\nLet $ABC$ be a triangle with circumcircle $\\omega$ and circumcenter $O$. The tangents to $\\omega$ at $B$ and $C$ intersect at $T$. The line through $T$ perpendicular to $AO$ meets the line $BC$ at $K$, and $D$ is the intersection of $AO$ and $BC$. Let $L$ be a point on the circumcircle of triangle $OTK$ such that $\\angle OLD = 90^\\circ$. Let $E$ be the foot of the perpendicular from $A$ to $BC$. Prove that the circumcircle of triangle $LED$ is tangent to $\\omega$.\n"
@title "IGO 2026 Advanced P3"
# Two tangents and a right angle on a second circle

A = (-2.1, 9.6)
B = (-4, 0)
C = (4, 0)
abc = polygon(A, B, C)
ω = circumcircle(A, B, C) [color=blue, label="ω"]
O = circumcenter(A, B, C)
T = intersect(perp(B, line(B, O)), perp(C, line(C, O)))
b = segment(B, T)
c = segment(C, T)
K = intersect(perp(T, line(A, O)), line(B, C))
k = segment(T, K) [color=gray]
s = segment(C, K)
D = intersect(line(A, O), line(B, C))
d = segment(A, D) [color=gray]
u = circumcircle(O, T, K) [color=teal]
L = intersect(u, diameter_circle(O, D), other(O)) [label_angle=110, label_dist=11]
h = segment(O, L)
g = segment(D, L)
r = mark_right(O, L, D)
E = foot(A, B, C)
e = segment(A, E) [color=gray]
v = circumcircle(L, E, D) [color=purple]

claim tangent(v, ω)
