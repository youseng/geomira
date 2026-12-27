@version 2
@writeup "## ISL 2024 G7\n\nLet $ABC$ be a triangle with incentre $I$ such that $AB<AC<BC$. The second intersections of $AI$, $BI$, and $CI$ with the circumcircle of triangle $ABC$ are $M_A$, $M_B$, and $M_C$, respectively. Lines $AI$ and $BC$ intersect at $D$ and lines $BM_C$ and $CM_B$ intersect at $X$. Suppose the circumcircles of triangles $XM_BM_C$ and $XBC$ intersect again at $S\\ne X$. Lines $BX$ and $CX$ intersect the circumcircle of triangle $SXM_A$ again at $P\\ne X$ and $Q\\ne X$, respectively.\n\nProve that the circumcentre of triangle $SID$ lies on $PQ$.\n"
@title "ISL 2024 G7"
# Three angle bisectors extended to the circumcircle

A = (-1.6, 4.7)
B = (-4, 0) [label_angle=0, label_dist=10]
C = (4, 0)
abc = polygon(A, B, C)
I = incenter(A, B, C) [label_angle=0, label_dist=10]
w = circumcircle(A, B, C) [color=gray]
s_0 = line(A, I) [hidden]
M_A = intersect(s_0, w, other(A))
M_B = intersect(line(B, I), w, other(B))
M_C = intersect(line(C, I), w, other(C))
D = intersect(s_0, line(B, C)) [label_angle=0, label_dist=10]
b = line(B, M_C) [color=blue]
j = line(C, M_B) [color=teal]
X = intersect(b, j)
s_1 = segment(A, M_A) [color=gray, dash=dashed]
s_2 = segment(B, M_B) [color=gray, dash=dashed]
s_3 = segment(C, M_C) [color=gray, dash=dashed]
u = circumcircle(X, M_B, M_C) [color=blue]
v = circumcircle(X, B, C) [color=teal]
S = intersect(u, v, other(X))
z = circumcircle(S, X, M_A) [color=purple]
P = intersect(b, z, other(X))
Q = intersect(j, z, other(X))
O = circumcenter(S, I, D) [color=orange]
a = line(P, Q) [color=orange]

claim O, P, Q collinear
