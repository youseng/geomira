@version 2
@writeup "## IMO 1984 P4\n\nLet $ABCD$ be a convex quadrilateral such that the line $CD$ is a tangent to the circle on $AB$ as diameter. Prove that the line $AB$ is a tangent to the circle on $CD$ as diameter if and only if the lines $BC$ and $AD$ are parallel.\n"
@title "IMO 1984 P4"
# Two circles on opposite sides of a convex quadrilateral
# Slide C along the tangent. Compare both tangency residuals against the parallelism condition.

A = (-4, 0)
B = (4, 0)
u = diameter_circle(B, A) [color=blue]
T = on(u, 4, 3) [label=""]
l = tangent(T, u) [color=gray]
D = on(l, 1/2) [label_angle=115, label_dist=10]
C = on(l, -39/32)
quad = polygon(A, B, C, D)
v = diameter_circle(C, D) [color=teal]
ab = line(A, B) [color=gray]

M = center(u) [hidden]
N = center(v) [hidden]
h = dist(M, l) - radius(u)
k = dist(N, ab) - radius(v)
