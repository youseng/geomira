@version 2
@writeup "## IGO 2018 Advanced P4\n\nQuadrilateral $ABCD$ is circumscribed around a circle. Diagonals $AC,BD$ are not perpendicular to each other. The angle bisectors of angles between these diagonals, intersect the segments $AB,BC,CD$ and $DA$ at points $K,L,M$ and $N$. Given that $KLMN$ is cyclic, prove that so is $ABCD$.\n"
@title "IGO 2018 Advanced P4"
# Independent fourth tangent
# Show contact and drag W from M. Keep a convex shape and nonperpendicular diagonals. Test KLMN first.

A = (-4.75, 2.2)
B = (1.2, 3.25)
O = (0, 0) [hidden]
T = foot(O, A, B) [hidden]
u = circle(O, T) [color=blue]
U = tangent_point(B, u, far_from(T)) [hidden]
V = tangent_point(A, u, far_from(T)) [hidden]
# Trial mode. The fourth tangent is independent. Check KLMN before ABCD.
@layer contact [visible=false]
W = on(u, -30.258506065643374) [color=orange, label_angle=10, layers=contact]
g = tangent(W, u) [hidden]
C = intersect(line(B, U), g)
D = intersect(line(A, V), g)
q = polygon(A, B, C, D)
s_1 = segment(A, C) [color=gray]
s_2 = segment(B, D) [color=gray]
P = intersect(s_1, s_2) [label_angle=238, label_dist=16]
m = bisector(A, P, B) [hidden]
n = bisector(B, P, C) [hidden]
K = intersect(m, segment(A, B))
L = intersect(n, segment(B, C)) [label_angle=175, label_dist=15]
M = intersect(m, segment(C, D))
N = intersect(n, segment(D, A))
s_3 = segment(K, M) [color=teal]
s_4 = segment(L, N) [color=teal]

claim concyclic(K, L, M, N)
claim concyclic(A, B, C, D)
