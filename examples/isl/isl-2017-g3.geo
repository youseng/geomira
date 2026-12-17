@version 2
@writeup "## ISL 2017 G3\n\nLet $O$ be the circumcenter of an acute scalene triangle $ABC$. Line $OA$ intersects the altitudes of $ABC$ through $B$ and $C$ at $P$ and $Q$, respectively. The altitudes meet at $H$.\n\nProve that the circumcenter of triangle $PQH$ lies on a median of triangle $ABC$.\n"
@title "ISL 2017 G3"
# A circumcentre on a median

A = (-2.9, 6)
B = (-4, 0)
C = (4, 0)
abc = polygon(A, B, C)
O = circumcenter(A, B, C)
m = line(O, A) [color=gray]
b = perp(B, line(A, C)) [color=teal]
c = perp(C, line(A, B)) [color=teal]
P = intersect(m, b)
Q = intersect(m, c)
H = orthocenter(A, B, C)
w = circumcircle(P, Q, H) [color=blue]
K = center(w)
