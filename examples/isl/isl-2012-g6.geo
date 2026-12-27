@version 2
@writeup "## ISL 2012 G6\n\nLet $ABC$ be a triangle with circumcenter $O$ and incenter $I$. The points $D$, $E$ and $F$ on the sides $BC$, $CA$ and $AB$ respectively are such that $BD+BF=CA$ and $CD+CE=AB$. The circumcircles of the triangles $BFD$ and $CDE$ intersect at $P\\ne D$.\n\nProve that $OP=OI$.\n"
@title "ISL 2012 G6"
# Two side-length sums
# Use D for which both transferred lengths give interior cuts and the circles meet again away from D.

A = (-1, 6)
B = (-4, 0)
C = (4, 0)
abc = polygon(A, B, C)
O = circumcenter(A, B, C)
I = incenter(A, B, C)
D = on(segment(B, C), 11/20)
F = intersect(segment(B, A), circle(B, dist(C, A)-dist(B, D)), near(B))
E = intersect(segment(C, A), circle(C, dist(A, B)-dist(C, D)), near(C))
u = circumcircle(B, F, D) [color=blue]
v = circumcircle(C, D, E) [color=teal]
P = intersect(u, v, other(D))
s_1 = segment(O, P) [color=purple]
s_2 = segment(O, I) [color=purple]

claim OP = OI
