@version 2
@writeup "## ISL 2014 G2\n\nLet $ABC$ be a triangle. The points $K$, $L$, and $M$ lie on the segments $BC$, $CA$, and $AB$, respectively, such that the lines $AK$, $BL$, and $CM$ intersect in a common point.\n\nProve that it is possible to choose two of the triangles $ALM$, $BMK$, and $CKL$ whose inradii sum up to at least the inradius of the triangle $ABC$.\n"
@title "ISL 2014 G2"
# Concurrent cevians and three inradii

A = (-1, 6)
B = (-4, 0)
C = (4, 0)
abc = polygon(A, B, C)
X = (0.6, 1.6)
K = intersect(line(A, X), line(B, C))
L = intersect(line(B, X), line(A, C))
M = intersect(line(C, X), line(A, B))
s_1 = segment(A, K) [color=gray, dash=dashed]
s_2 = segment(B, L) [color=gray, dash=dashed]
s_3 = segment(C, M) [color=gray, dash=dashed]
q = polygon(K, L, M)
w = incircle(A, B, C) [color=blue]
u = incircle(A, L, M) [color=teal]
v = incircle(B, M, K) [color=teal]
z = incircle(C, K, L) [color=teal]
