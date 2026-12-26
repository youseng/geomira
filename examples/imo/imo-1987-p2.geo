@version 2
@writeup "## IMO 1987 P2\n\nIn an acute-angled triangle $ABC$ the interior bisector of the angle $A$ intersects $BC$ at $L$ and intersects the circumcircle of $ABC$ again at $N$. From point $L$ perpendiculars are drawn to $AB$ and $AC$, the feet of these perpendiculars being $K$ and $M$ respectively. Prove that the quadrilateral $AKNM$ and the triangle $ABC$ have equal areas.\n"
@title "IMO 1987 P2"
# An angle bisector and a pair of perpendiculars

B = (-4, 0)
C = (4, 0)
A = (-1, 5)
w = circumcircle(A, B, C) [color=gray]
abc = polygon(A, B, C)
L = intersect(bisector(B, A, C), segment(B, C))
N = intersect(w, line(A, L), other(A))
an = segment(A, N) [color=teal]
K = foot(L, line(A, B))
M = foot(L, line(A, C))
kl = segment(K, L) [color=purple, dash=dashed]
lm = segment(L, M) [color=purple, dash=dashed]
k = mark_right(L, K, B)
m = mark_right(L, M, C)
aknm = polygon(A, K, N, M) [color=blue, width=2]
