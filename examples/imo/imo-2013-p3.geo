@version 2
@writeup "## IMO 2013 P3\n\nLet the excircle of triangle $ABC$ opposite the vertex $A$ be tangent to the side $BC$ at the point $A_1$. Define the points $B_1$ on $CA$ and $C_1$ on $AB$ analogously, using the excircles opposite $B$ and $C$, respectively. Suppose that the circumcentre of triangle $A_1B_1C_1$ lies on the circumcircle of triangle $ABC$. Prove that triangle $ABC$ is right-angled.\n\nThe excircle of triangle $ABC$ opposite the vertex $A$ is the circle that is tangent to the line segment $BC$, to the ray $AB$ beyond $B$, and to the ray $AC$ beyond $C$. The excircles opposite $B$ and $C$ are similarly defined.\n"
@title "IMO 2013 P3"
# The circumcentre of the three points of tangency
# Switch on the excircles in Layers to see all three contacts.

@layer excircles [visible=false]
B = (-4, 0)
C = (4, 0)
# A is placed numerically. Recheck after dragging.
# Move A such that K on w
A = (2.4, 3.2)
abc = polygon(A, B, C)
w = circumcircle(A, B, C) [color=blue]
J_1 = excenter(A, B, C) [layers=excircles]
J_2 = excenter(B, C, A) [layers=excircles]
J_3 = excenter(C, A, B) [layers=excircles]
A_1 = foot(J_1, B, C)
B_1 = foot(J_2, C, A)
C_1 = foot(J_3, A, B)
e_a = circle(J_1, A_1) [color=gray, layers=excircles]
e_b = circle(J_2, B_1) [color=gray, layers=excircles]
e_c = circle(J_3, C_1) [color=gray, layers=excircles]
u = polygon(A_1, B_1, C_1) [color=teal]
K = circumcenter(A_1, B_1, C_1) [color=purple]
