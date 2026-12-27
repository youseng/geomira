@version 2
@writeup "## USA TSTST 2023 P8\n\nLet $ABC$ be an equilateral triangle with side length 1. Points $A_1$ and $A_2$ are chosen on side $BC$, points $B_1$ and $B_2$ are chosen on side $CA$, and points $C_1$ and $C_2$ are chosen on side $AB$ such that $BA_1<BA_2, CB_1<CB_2$, and $AC_1<AC_2$. Suppose that the three line segments $B_1C_2, C_1A_2$, and $A_1B_2$ are concurrent, and the perimeters of triangles $AB_2C_1, BC_2A_1$, and $CA_2B_1$ are all equal. Find all possible values of this common perimeter.\n"
@title "USA TSTST 2023 P8"
# Perimeter trial
# Drag K and the three first side points, keeping strict side orders, and compare the three perimeters.
# Source: https://web.evanchen.cc/exams/TSTST-2023.pdf

B = (0, 0)
C = on(circle(B, 1), 0)
A = rotate(C, B, 60)
abc = polygon(A, B, C)
K = (0.5568900126422252, 0.2516588178958211) [label="K"]
A_1 = on(segment(B, C), 33/83)
B_1 = on(segment(C, A), 23/73)
C_1 = on(segment(A, B), 13/63)
A_2 = intersect(line(K, C_1), segment(B, C))
B_2 = intersect(line(K, A_1), segment(C, A))
C_2 = intersect(line(K, B_1), segment(A, B))
u = polygon(A, B_2, C_1) [color=teal]
v = polygon(B, C_2, A_1) [color=teal]
w = polygon(C, A_2, B_1) [color=teal]
a = segment(B_1, C_2) [color=blue]
b = segment(C_1, A_2) [color=blue]
c = segment(A_1, B_2) [color=blue]
p_A = dist(A, B_2) + dist(B_2, C_1) + dist(C_1, A)
p_B = dist(B, C_2) + dist(C_2, A_1) + dist(A_1, B)
p_C = dist(C, A_2) + dist(A_2, B_1) + dist(B_1, C)
g_A = dist(B, A_2) - dist(B, A_1)
g_B = dist(C, B_2) - dist(C, B_1)
g_C = dist(A, C_2) - dist(A, C_1)
