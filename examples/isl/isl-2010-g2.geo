@version 2
@writeup "## ISL 2010 G2\n\nPoint $P$ lies inside triangle $ABC$. Lines $AP$, $BP$, $CP$ meet the circumcircle of $ABC$ again at points $K$, $L$, $M$, respectively. The tangent to the circumcircle at $C$ meets line $AB$ at $S$.\n\nProve that $SC=SP$ if and only if $MK=ML$.\n"
@title "ISL 2010 G2"
# Three cevians and a tangent at C
# Drag P inside ABC. Compare the two differences in Objects, keeping the tangent intersection finite.

A = (2, 4)
B = (-4, 0)
C = (4, 0)
abc = polygon(A, B, C)
P = (1, 1.5)
w = circumcircle(A, B, C) [color=blue]
K = intersect(line(A, P), w, other(A))
L = intersect(line(B, P), w, other(B))
M = intersect(line(C, P), w, other(C))
s_1 = segment(A, K) [color=gray]
s_2 = segment(B, L) [color=gray]
s_3 = segment(C, M) [color=gray]
S = intersect(tangent(C, w), line(A, B))
s_4 = segment(S, B) [color=teal]
s_5 = segment(S, C) [color=teal]
s_6 = segment(S, P) [color=teal]
s_7 = segment(M, K) [color=purple]
s_8 = segment(M, L) [color=purple]

sides = dist(S, C) - dist(S, P)
chords = dist(M, K) - dist(M, L)
