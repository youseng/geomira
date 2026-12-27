@version 2
@writeup "## IGO 2016 Elementary P4\n\nIn a right-angled triangle $ABC$ ($\\angle A = 90^\\circ$), the perpendicular bisector of $BC$ intersects the line $AC$ in $K$ and the perpendicular bisector of $BK$ intersects the line $AB$ in $L$. If the line $CL$ be the internal bisector of angle $C$, find all possible values for angles $B$ and $C$.\n"
@title "IGO 2016 Elementary P4"
# Second position of K
# The perpendicular bisectors meet the full lines AC and AB. Compare the order of A, C and K.

A = (0, 0)
B = (7, 0)
C = homothety(rotate(B, A, 90), A, 1 / sqrt(3))
# Here K lies beyond A on line AC.
abc = polygon(A, B, C)
r = mark_right(B, A, C)
g = perp_bisector(B, C) [color=blue]
K = intersect(g, line(A, C))
ak = segment(A, K) [color=gray]
s_1 = segment(B, K) [color=gray]
h = perp_bisector(B, K) [color=teal]
L = intersect(h, line(A, B))
s_2 = segment(C, L) [color=purple]
u = mark_angle(A, C, L) [color=purple]
v = mark_angle(L, C, B) [color=purple]
M = midpoint(B, C) [hidden]
N = midpoint(B, K) [hidden]

claim ∠ACL = ∠LCB
