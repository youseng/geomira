@version 2
@writeup "## USA TSTST 2025 P9\n\nLet acute triangle $ABC$ have orthocenter $H$. Let $B_1$, $C_1$, $B_2$, and $C_2$ be collinear points which lie on lines $AB$, $AC$, $BH$, and $CH$, respectively. Let $\\omega_B$ and $\\omega_C$ be the circumcircles of triangles $BB_1B_2$ and $CC_1C_2$, respectively. Prove that the radical axis of $\\omega_B$ and $\\omega_C$ intersects the line through their centers on the nine-point circle of triangle $ABC$.\n"
@title "USA TSTST 2025 P9"
# A radical axis and the nine-point circle
# Source: https://github.com/usa-tst-public/USA-TST-Archive/blob/bc728288790e62c16a0026a11ab4cc1b034519ac/TSTST2025Problems.pdf

# Slide B₁ and C₁ on either extension as well as inside their sides. Retain nondegenerate circles and a finite intersection K.

A = (-1.25, 11)
B = (-4, 0) [label_angle=180, label_dist=16]
C = (4, 0)
abc = polygon(A, B, C)
H = orthocenter(A, B, C)
B_1 = on(line(A, B), 9/20) [label_angle=315, label_dist=10]
C_1 = on(line(A, C), 19/100) [label_angle=330, label_dist=11]
g = line(B_1, C_1)
b = line(B, H) [color=gray]
c = line(C, H) [color=gray]
B_2 = intersect(g, b)
C_2 = intersect(g, c)
ω_B = circumcircle(B, B_1, B_2) [color=blue]
name = text(on(ω_B, 123), "ω_B") [color=blue, label_angle=123, label_dist=16]
ω_C = circumcircle(C, C_1, C_2) [color=teal, label="ω_C"]
U = center(ω_B) [label=""]
V = center(ω_C) [label=""]
l = line(U, V) [color=gray, dash=dashed]
a = radical_axis(ω_B, ω_C) [color=purple]
K = intersect(a, l) [label=""]
n = ninepoint_circle(A, B, C) [color=purple]
L = midpoint(A, B) [hidden]
M = midpoint(B, C) [hidden]
N = midpoint(C, A) [hidden]

claim K on n
