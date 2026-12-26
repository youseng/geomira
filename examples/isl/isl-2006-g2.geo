@version 2
@writeup "## ISL 2006 G2\n\nLet $ABCD$ be a trapezoid with parallel sides $AB>CD$. Points $K$ and $L$ lie on the line segments $AB$ and $CD$, respectively, so that $AK/KB=DL/LC$. Suppose that there are points $P$ and $Q$ on the line segment $KL$ satisfying $\\angle APB=\\angle BCD$ and $\\angle CQD=\\angle ABC$.\n\nProve that the points $P$, $Q$, $B$ and $C$ are concyclic.\n"
@title "ISL 2006 G2"
# Two angles on a transversal of a trapezoid

A = (-5, 0)
B = (5, 0)
D = (-4, 11)
C = on(segment(D, translate(B, A, D)), 3/4)
q = polygon(A, B, C, D)
K = on(segment(A, B), 7/20)
L = on(segment(D, C), dist(A, K)/dist(A, B))
s_1 = segment(K, L) [color=gray]
P on segment KL such that angle APB = angle BCD, closest to K
Q on segment KL such that angle CQD = angle ABC, closest to L
s_2 = segment(P, A) [color=blue]
s_3 = segment(P, B) [color=blue]
s_4 = segment(Q, C) [color=teal]
s_5 = segment(Q, D) [color=teal]

claim PQBC cyclic
