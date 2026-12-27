@version 2
@writeup "## ISL 2023 G8\n\nLet $ABC$ be an equilateral triangle. Points $A_1$, $B_1$, $C_1$ lie inside triangle $ABC$ such that triangle $A_1B_1C_1$ is scalene, $BA_1=A_1C$, $CB_1=B_1A$, $AC_1=C_1B$ and $\\angle BA_1C+\\angle CB_1A+\\angle AC_1B=480^\\circ$. Lines $BC_1$ and $CB_1$ intersect at $A_2$; lines $CA_1$ and $AC_1$ intersect at $B_2$; and lines $AB_1$ and $BA_1$ intersect at $C_2$.\n\nProve that the circumcircles of triangles $AA_1A_2$, $BB_1B_2$, $CC_1C_2$ have two common points.\n"
@title "ISL 2023 G8"
# Three points on the medians
# Keep 120° < γ < 180° and A₁B₁C₁ scalene. The construction uses the half-angle at C₁.

B = (-3.493, -1.524) [label_angle=220, label_dist=9]
C = (3.872, 1.601)
A = rotate(C, B, 60)
abc = polygon(A, B, C)

A_1 = on(segment(midpoint(B, C), A), 7/100) [label_angle=285, label_dist=32]
B_1 = on(segment(midpoint(C, A), B), 39/200) [label_angle=68, label_dist=12]
M = midpoint(A, B) [hidden]
γ = 480 - angle(B, A_1, C) - angle(C, B_1, A)
C_1 = divide(M, C, 1/(sqrt(3)*tan(γ/2))) [label_angle=178, label_dist=30]
A_2 = intersect(line(B, C_1), line(C, B_1)) [label_angle=168, label_dist=8]
B_2 = intersect(line(C, A_1), line(A, C_1)) [label_angle=330, label_dist=5]
C_2 = intersect(line(A, B_1), line(B, A_1)) [label_angle=300, label_dist=6]
u = segment(B, A_2) [color=gray]
v = segment(C, A_2) [color=gray]
w = segment(C, B_2) [color=gray]
x = segment(A, B_2) [color=gray]
y = segment(A, C_2) [color=gray]
z = segment(B, C_2) [color=gray]

a = circumcircle(A, A_1, A_2) [color=blue]
b = circumcircle(B, B_1, B_2) [color=teal]
c = circumcircle(C, C_1, C_2) [color=purple]
# The two orange points use circles a and b alone. Check both against circle c.
U = intersect(a, b, orient(+)) [color=orange, label=""]
V = intersect(a, b, other(U)) [color=orange, label=""]

claim concyclic(C, C_1, C_2, intersect(a, b, orient(+)), intersect(a, b, orient(-)))
