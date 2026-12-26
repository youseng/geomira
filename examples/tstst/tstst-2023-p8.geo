@version 2
@writeup "## USA TSTST 2023 P8\n\nLet $ABC$ be an equilateral triangle with side length 1. Points $A_1$ and $A_2$ are chosen on side $BC$, points $B_1$ and $B_2$ are chosen on side $CA$, and points $C_1$ and $C_2$ are chosen on side $AB$ such that $BA_1<BA_2, CB_1<CB_2$, and $AC_1<AC_2$. Suppose that the three line segments $B_1C_2, C_1A_2$, and $A_1B_2$ are concurrent, and the perimeters of triangles $AB_2C_1, BC_2A_1$, and $CA_2B_1$ are all equal. Find all possible values of this common perimeter.\n"
@title "USA TSTST 2023 P8"
# Three concurrent segments in a unit equilateral triangle
# Source: https://web.evanchen.cc/exams/TSTST-2023.pdf

B = (0, 0)
C = on(circle(B, 1), 0)
A = rotate(C, B, 60)
abc = polygon(A, B, C)
x = param(0.18, 0.82, 0.74)
y = param(0.18, 0.82, 0.34)
z = param(0.18, 0.82, 0.54)
B_2 = divide(A, C, x/(1+x))
C_1 = divide(A, B, (1-x)/(2-x))
C_2 = divide(B, A, y/(1+y))
A_1 = divide(B, C, (1-y)/(2-y))
A_2 = divide(C, B, z/(1+z))
B_1 = divide(C, A, (1-z)/(2-z))
u = polygon(A, B_2, C_1) [color=teal]
v = polygon(B, C_2, A_1) [color=teal]
w = polygon(C, A_2, B_1) [color=teal]
a = segment(B_1, C_2) [color=blue]
b = segment(C_1, A_2) [color=blue]
c = segment(A_1, B_2) [color=blue]
K = intersect(a, b) [label=""]
