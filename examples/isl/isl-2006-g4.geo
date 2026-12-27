@version 2
@writeup "## ISL 2006 G4\n\nA point $D$ is chosen on the side $AC$ of a triangle $ABC$ with $\\angle C<\\angle A<90^\\circ$ in such a way that $BD=BA$. The incircle of $ABC$ is tangent to $AB$ and $AC$ at points $K$ and $L$, respectively. Let $J$ be the incentre of triangle $BCD$.\n\nProve that the line $KL$ intersects the line segment $AJ$ at its midpoint.\n"
@title "ISL 2006 G4"
# An equal chord and two incentres
# Use ∠C < ∠A < 90°. Select the second point D strictly between A and C, distinct from A.

A = (-2, 5)
B = (0, 0)
C = (7, 0)
abc = polygon(A, B, C)
D = intersect(segment(A, C), circle(B, A), other(A))
s_1 = segment(B, D) [color=gray]
w = incircle(A, B, C) [color=blue]
K = foot(center(w), line(A, B))
L = foot(center(w), line(A, C))
J = incenter(B, C, D) [label_angle=0, label_dist=9]
s_2 = segment(A, J) [color=teal]
v = line(K, L) [color=purple]

claim on(midpoint(A, J), KL)
