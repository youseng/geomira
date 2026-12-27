@version 2
@writeup "## IGO 2025 Advanced P4\n\nGiven an isosceles triangle $ABC$ with $AB=AC$, let points $M$ and $N$ lie on side $BC$ such that $\\angle{MAN}=\\frac{1}{2}\\angle{BAC}$, and $M$ lies between $B$ and $N$. $P$ is the center of the circumcircle of triangle $AMN$. The perpendicular bisectors of $AM$ and $AN$ intersect $BC$ at points $R$ and $Q$, respectively. Points $S$ and $T$ lie on $PR$ and $PQ$, such that $ST \\perp PA$. $K$ and $L$ are the reflections of $A$ with respect to lines $QS$ and $RT$, respectively. Prove that the circumcircles $(CMK)$ and $(BNL)$ intersect on the perpendicular bisector of side $BC$.\n"
@title "IGO 2025 Advanced P4"
# Supporting lines
# Use PR and PQ as full lines. S and T start beyond R and Q. Retain the original drawing for segment intersections.

B = (-4, 0)
C = (4, 0)
h = perp_bisector(B, C) [color=gray, dash=dashed]
A = on(h, 13/32)
abc = polygon(A, B, C)
M = on(segment(B, C), 21/64)
N = intersect(segment(B, C), rotate(ray(A, M), A, angle(B, A, C) / 2))
am = segment(A, M) [color=gray]
an = segment(A, N) [color=gray]
P = circumcenter(A, M, N) [label_angle=270, label_dist=6]
R = intersect(perp_bisector(A, M), line(B, C)) [label_angle=225]
Q = intersect(perp_bisector(A, N), line(B, C))
pr = line(P, R) [color=gray]
pq = line(P, Q) [color=gray]
S = on(pr, 6/5)
T = intersect(pq, perp(S, line(P, A)))
st = segment(S, T) [color=purple]
qs = segment(Q, S) [color=blue]
rt = segment(R, T) [color=teal]
K = reflect(A, line(Q, S))
L = reflect(A, line(R, T))
ak = segment(A, K) [color=blue, dash=dashed]
al = segment(A, L) [color=teal, dash=dashed]
ap = segment(A, P) [color=purple]
u = circumcircle(C, M, K) [color=blue]
v = circumcircle(B, N, L) [color=teal]

claim on(intersect(h, radical_axis(u, v)), u)
