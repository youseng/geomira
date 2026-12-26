@version 2
@writeup "## IMO 1998 P1\n\nIn the convex quadrilateral $ABCD$, the diagonals $AC$ and $BD$ are perpendicular and the opposite sides $AB$ and $DC$ are not parallel. Suppose that the point $P$, where the perpendicular bisectors of $AB$ and $DC$ meet, is inside $ABCD$. Prove that $ABCD$ is a cyclic quadrilateral if and only if the triangles $ABP$ and $CDP$ have equal areas.\n"
@title "IMO 1998 P1"
# Perpendicular diagonals and two perpendicular bisectors
# Slide D along the perpendicular to compare the areas as D moves off the circle.

A = (-4, 0)
C = (6, 0)
ac = segment(A, C)
O = on(ac, 2/5) [label=""]
l = perp(O, ac) [hidden]
B = on(l, -3/10)
D = on(l, 4/5)
quad = polygon(A, B, C, D)
bd = segment(B, D)
right = mark_right(A, O, D)
M = midpoint(A, B) [label=""]
N = midpoint(D, C) [label=""]
P = intersect(perp_bisector(A, B), perp_bisector(D, C)) [label_angle=145, label_dist=11]
m = segment(M, P) [color=gray, dash=dashed]
n = segment(N, P) [color=gray, dash=dashed]
r = mark_right(P, M, B)
s = mark_right(P, N, D)
abp = polygon(A, B, P) [color=blue]
cdp = polygon(C, D, P) [color=teal]
w = circumcircle(A, B, C) [color=purple]
