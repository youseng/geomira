@version 2
@writeup "## USA TSTST 2021 P8\n\nLet $ABC$ be a scalene triangle. Points $A_1, B_1$ and $C_1$ are chosen on segments $BC$, $CA$, and $AB$, respectively, such that $\\triangle A_1B_1C_1$ and $\\triangle ABC$ are similar. Let $A_2$ be the unique point on line $B_1C_1$ such that $AA_2=A_1A_2$. Points $B_2$ and $C_2$ are defined similarly. Prove that $\\triangle A_2B_2C_2$ and $\\triangle ABC$ are similar.\n"
@title "USA TSTST 2021 P8"
# An inscribed similar triangle and three perpendicular bisectors
# Source: https://web.evanchen.cc/exams/TSTST-2021.pdf

A = (-0.5, 6.25)
B = (-4, 0)
C = (4, 0)
abc = polygon(A, B, C)
A_1 = on(segment(B, C), 21/50)
U = translate(A_1, A, C) [hidden]
V = translate(A_1, A, B) [hidden]
B_1 = intersect(segment(C, A), spiral(line(A, B), A_1, U, A_1, V))
C_1 = spiral(C, A, B, A_1, B_1) [label_angle=20, label_dist=10]
p = polygon(A_1, B_1, C_1) [color=blue]
l = perp_bisector(A, A_1) [color=gray, dash=dashed]
m = perp_bisector(B, B_1) [color=gray, dash=dashed]
n = perp_bisector(C, C_1) [color=gray, dash=dashed]
A_2 = intersect(line(B_1, C_1), l)
B_2 = intersect(line(C_1, A_1), m)
C_2 = intersect(line(A_1, B_1), n)
q = polygon(A_2, B_2, C_2) [color=purple]

claim similar(A_2B_2C_2, ABC)
