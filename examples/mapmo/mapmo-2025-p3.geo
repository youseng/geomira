@version 2
@writeup "## Malaysian APMO Camp Selection Test 2025 P3\n\nA fixed triangle $ABC$ is right angled at $A$, and $M$ is a fixed point inside the triangle such that $BM=BA$. Let $O$ be a point on line $BC$, and suppose the ray $OM$ beyond $M$ intersects the interior and exterior angle bisector of $\\angle ACM$ at $S$ and $T$ respectively.\n\nProve that there exist a fixed point $J$ such that circumcircles of triangles $JOM$ and $CST$ are always tangent, regardless of the choice of $O$.\n"
@title "Malaysian APMO Camp Selection Test 2025 P3"
# A ray meeting the interior and exterior bisectors
# Source: https://artofproblemsolving.com/community/c4250311
# February 23, 2025. O can move along line BC.

A = (0, 0)
B = (8, 0)
C = on(perp(A, line(A, B)), 7/5)
bc = line(B, C) [color=gray, dash=dashed]
abc = polygon(A, B, C)
a = mark_right(B, A, C)
u = circle(B, A) [hidden]
U = intersect(u, segment(B, C), along(+)) [hidden]
V = intersect(u, bisector(A, B, C), same_side(C, line(A, B))) [hidden]
M = on(arc(A, V, U), 5, -2)
bm = segment(B, M)
ba = mark_segment(B, A)
m = mark_segment(B, M)
cm = segment(C, M)
O = on(bc, 5/16)
r = ray(M, reflect(O, M)) [hidden]
S = intersect(r, bisector(A, C, M)) [label_angle=290, label_dist=9]
T = intersect(r, ext_bisector(A, C, M))
om = ray(O, M) [color=purple]
cs = segment(C, S) [color=blue]
ct = segment(C, T) [color=blue]
w = circumcircle(C, S, T) [color=teal]
