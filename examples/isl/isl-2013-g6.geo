@version 2
@writeup "## ISL 2013 G6\n\nLet the excircle of the triangle $ABC$ lying opposite to $A$ touch its side $BC$ at the point $A_1$. Define the points $B_1$ and $C_1$ analogously. Suppose that the circumcentre of the triangle $A_1B_1C_1$ lies on the circumcircle of the triangle $ABC$.\n\nProve that the triangle $ABC$ is right-angled.\n"
@title "ISL 2013 G6"
# Circumcentre of the three excontacts

B = (-4, 0)
C = (4, 0)
# A is placed numerically. Recheck after dragging.
# Move A such that K on w
A = (2.4, 3.2)
abc = polygon(A, B, C)
w = circumcircle(A, B, C) [color=blue]
A_1 = foot(excenter(A, B, C), line(B, C))
B_1 = foot(excenter(B, C, A), line(C, A))
C_1 = foot(excenter(C, A, B), line(A, B))
u = polygon(A_1, B_1, C_1) [color=teal]
K = circumcenter(A_1, B_1, C_1) [color=purple]
