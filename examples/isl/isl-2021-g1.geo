@version 2
@writeup "## ISL 2021 G1\n\nLet $ABCD$ be a parallelogram such that $AC=BC$. A point $P$ is chosen on the extension of the segment $AB$ beyond $B$. The circumcircle of the triangle $ACD$ meets the segment $PD$ again at $Q$, and the circumcircle of the triangle $APQ$ meets the segment $PC$ again at $R$.\n\nProve that the lines $CD$, $AQ$, and $BR$ are concurrent.\n"
@title "ISL 2021 G1"
# A parallelogram with a diagonal equal to a side

A = (-3, 0)
B = (3, 0)
C = on(perp_bisector(A, B), 4/5)
D = translate(C, B, A)
q = polygon(A, B, C, D)
P = on(ray(B, reflect(A, B)), 2/3)
s_1 = segment(A, P) [color=gray]
s_2 = segment(P, C) [color=gray]
s_3 = segment(P, D) [color=gray]
s_4 = segment(A, C) [color=gray]
u = circumcircle(A, C, D) [color=blue]
Q = intersect(segment(P, D), u, other(D))
w = circumcircle(A, P, Q) [color=teal]
R = intersect(segment(P, C), w, other(P))
x = line(C, D) [color=gray]
y = line(A, Q) [color=purple]
z = line(B, R) [color=purple]

claim CD, AQ, BR concurrent
