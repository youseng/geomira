@version 2
@writeup "## IGO 2017 Advanced P3\n\nLet $O$ be the circumcenter of triangle $ABC$. Line $CO$ intersects the altitude through $A$ at point $K$. Let $P,M$ be the midpoints of $AK$, $AC$ respectively. If $PO$ intersects $BC$ at $Y$, and the circumcircle of triangle $BCM$ meets $AB$ at $X$, prove that $BXOY$ is cyclic.\n"
@title "IGO 2017 Advanced P3"
# Two midpoints on a triangle and its altitude

A = (1.2, 10)
B = (-4, 0)
C = (4, 0)
abc = polygon(A, B, C)
O = circumcenter(A, B, C) [label_angle=181, label_dist=12]
H = foot(A, B, C) [hidden]
K = intersect(line(C, O), line(A, H))
P = midpoint(A, K)
M = midpoint(A, C)
Y = intersect(line(P, O), line(B, C))
u = circumcircle(B, C, M) [color=blue]
X = intersect(u, line(A, B), other(B)) [label_angle=88, label_dist=15]
s_1 = segment(A, H) [color=gray]
s_2 = segment(C, O) [color=teal]
s_3 = segment(P, Y) [color=purple]
r = mark_right(A, H, C)
t_1 = mark_segment(A, P)
t_2 = mark_segment(P, K)
t_3 = mark_segment(A, M, 2)
t_4 = mark_segment(M, C, 2)

claim concyclic(B, X, O, Y)
