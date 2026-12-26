@version 2
@writeup "## IMO 1984 P4\n\nLet $ABCD$ be a convex quadrilateral such that the line $CD$ is a tangent to the circle on $AB$ as diameter. Prove that the line $AB$ is a tangent to the circle on $CD$ as diameter if and only if the lines $BC$ and $AD$ are parallel.\n"
@title "IMO 1984 P4"
# Two circles on opposite sides of a convex quadrilateral

A = (-4, 0)
B = (4, 0)
M = midpoint(A, B) [hidden]
u = circle(M, B) [color=blue]
T = on(u, 4, 3) [label=""]
l = tangent(T, u) [color=gray]
D = on(l, 1/2) [label_angle=115, label_dist=10]
C = on(l, -39/32)
quad = polygon(A, B, C, D)
N = midpoint(C, D) [hidden]
v = circle(N, C) [color=teal]
ab = line(A, B) [color=gray]
# Slide C on the tangent to explore the equivalence.
