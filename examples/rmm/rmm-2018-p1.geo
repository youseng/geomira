@version 2
@writeup "## RMM 2018 P1\n\nLet $ABCD$ be a cyclic quadrangle and let $P$ be a point on the side $AB$. The diagonal $AC$ crosses the segment $DP$ at $Q$. The parallel through $P$ to $CD$ crosses the extension of the side $BC$ beyond $B$ at $K$, and the parallel through $Q$ to $BD$ crosses the extension of the side $BC$ beyond $B$ at $L$. Prove that the circumcircles of the triangles $BKP$ and $CLQ$ are tangent.\n"
@title "RMM 2018 P1"
# Parallels through points on a side and diagonal

O = (0, 0) [hidden]
ω = circle(O, 5) [color=gray]
A = on(ω, 52)
B = on(ω, 183)
C = on(ω, 241)
D = on(ω, 283)
q = polygon(A, B, C, D)
P = on(segment(A, B), 27/50)
a = segment(A, C)
b = segment(D, P)
Q = intersect(a, b)
l = ray(C, B) [color=gray]
j = ray(B, reflect(C, B)) [hidden]
K = intersect(parallel(P, line(C, D)), j)
L = intersect(parallel(Q, line(B, D)), j)
s_1 = segment(P, K) [color=teal]
s_2 = segment(Q, L) [color=blue]
s_3 = segment(B, D) [color=blue, dash=dashed]
u = circumcircle(B, K, P) [color=teal]
v = circumcircle(C, L, Q) [color=blue]

claim tangent(u, v)
