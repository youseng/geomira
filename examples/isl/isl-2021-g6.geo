@version 2
@writeup "## ISL 2021 G6\n\nDetermine all integers $n\\ge3$ satisfying the following property: every convex $n$-gon whose sides all have length $1$ contains an equilateral triangle of side length $1$. (Every polygon is assumed to contain its boundary.)\n"
@title "ISL 2021 G6"
# Equilateral polygons

# One example with n = 5.
A = (0, 0)
B = on(circle(A, 1), 0)
C = on(circle(B, 1), 64)
E = on(circle(A, 1), 117)
D = intersect(circle(C, 1), circle(E, 1), far_from(A))
q = polygon(A, B, C, D, E)
T = rotate(B, A, 60)
u = polygon(A, B, T) [color=teal]
