@version 2
@writeup "## ISL 2011 G1\n\nLet $ABC$ be an acute triangle. Let $\\omega$ be a circle whose center $L$ lies on the side $BC$. Suppose that $\\omega$ is tangent to $AB$ at $B'$ and to $AC$ at $C'$. Suppose also that the circumcenter $O$ of the triangle $ABC$ lies on the shorter arc $B'C'$ of $\\omega$.\n\nProve that the circumcircle of $ABC$ and $\\omega$ meet at two points.\n"
@title "ISL 2011 G1"
# A circumcentre on a contact arc

B = (-4, 0)
C = (4, 0)
# A is a numerical placement. Check the contact arc after dragging.
# Move A such that O on ω
A = (-2, 8.48384904562071)
abc = polygon(A, B, C)
L = intersect(bisector(B, A, C), line(B, C))
B' = foot(L, A, B)
C' = foot(L, A, C)
ω = circle(L, B') [color=teal, label="ω"]
O = circumcenter(A, B, C)
g = circumcircle(A, B, C) [color=blue]
s_1 = segment(L, B') [color=gray]
s_2 = segment(L, C') [color=gray]
