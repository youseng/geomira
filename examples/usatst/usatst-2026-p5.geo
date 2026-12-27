@version 2
@writeup "## USA TST 2026 P5\n\nLet $ABC$ be an acute scalene triangle with circumcircle $\\Gamma$, and let $M$ the midpoint of $BC$. Let $\\omega$ be the circumcircle of triangle formed by $BC$ and the two common external tangents of the circumcircles $ABM$ and $ACM$. Prove that the internal bisector of $\\angle BAC$ and the perpendicular bisector of $AM$ intersect on the radical axis of $\\omega$ and $\\Gamma$.\n"
@title "USA TST 2026 P5"
# Two common external tangents and a radical axis
# Source: https://github.com/usa-tst-public/USA-TST-Archive/blob/bc728288790e62c16a0026a11ab4cc1b034519ac/IMOTST2026Problems.pdf

A = (-4, -2.75) [label_angle=155, label_dist=20]
B = (0, -4) [label_angle=335, label_dist=8]
C = (0, 4) [label_angle=25]
abc = polygon(A, B, C)
Γ = circumcircle(A, B, C) [color=gray, label="Γ"]
M = midpoint(B, C) [label_angle=115, label_dist=11]
am = segment(A, M) [color=gray]
u = circumcircle(A, B, M) [color=gray, dash=dashed]
v = circumcircle(A, C, M) [color=gray, dash=dashed]
l = tangent(u, v, along(-), orient(+)) [color=teal]
m = tangent(u, v, along(-), orient(-)) [color=teal]
T = intersect(l, m) [label=""]
h_0 = line(B, C) [hidden]
Y = intersect(l, h_0) [label=""]
Z = intersect(m, h_0) [label=""]
yz = segment(Y, Z) [color=teal]
ω = circumcircle(T, Y, Z) [color=blue, label="ω"]
b = bisector(B, A, C) [color=purple]
p = perp_bisector(A, M) [color=purple]
K = intersect(b, p) [label=""]
r = radical_axis(ω, Γ) [color=purple, dash=dashed]

claim K on r
