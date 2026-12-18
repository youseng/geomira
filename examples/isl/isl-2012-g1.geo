@version 2
@writeup "## ISL 2012 G1\n\nIn the triangle $ABC$ the point $J$ is the center of the excircle opposite to $A$. This excircle is tangent to the side $BC$ at $M$, and to the lines $AB$ and $AC$ at $K$ and $L$ respectively. The lines $LM$ and $BJ$ meet at $F$, and the lines $KM$ and $CJ$ meet at $G$. Let $S$ be the point of intersection of the lines $AF$ and $BC$, and let $T$ be the point of intersection of the lines $AG$ and $BC$.\n\nProve that $M$ is the midpoint of $ST$.\n"
@title "ISL 2012 G1"
# Three contacts of an excircle

A = (-1.75, 5)
B = (-4, 0)
C = (4, 0)
abc = polygon(A, B, C)
J = excenter(A, B, C)
w = excircle(A, B, C) [color=blue]
M = foot(J, B, C)
K = foot(J, A, B)
L = foot(J, A, C)
s_1 = segment(A, K) [color=gray]
s_2 = segment(A, L) [color=gray]
F = intersect(line(L, M), line(B, J))
G = intersect(line(K, M), line(C, J))
s_3 = segment(L, M) [color=teal]
s_4 = segment(B, J) [color=teal]
s_5 = segment(K, M) [color=purple]
s_6 = segment(C, J) [color=purple]
S = intersect(line(A, F), line(B, C))
T = intersect(line(A, G), line(B, C))
u = line(A, F) [color=teal]
v = line(A, G) [color=purple]
m = line(B, C) [color=gray]

claim M = midpoint(S, T)
