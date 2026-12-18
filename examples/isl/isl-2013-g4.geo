@version 2
@writeup "## ISL 2013 G4\n\nLet $ABC$ be a triangle with $\\angle B>\\angle C$. Let $P$ and $Q$ be two different points on line $AC$ such that $\\angle PBA=\\angle QBA=\\angle ACB$ and $A$ is located between $P$ and $C$. Suppose that there exists an interior point $D$ of segment $BQ$ for which $PD=PB$. Let the ray $AD$ intersect the circle $ABC$ at $R\\ne A$.\n\nProve that $QB=QR$.\n"
@title "ISL 2013 G4"
# A circle through an interior segment point

A = (-1, 3.6)
B = (-4, 0)
C = (4, 0)
abc = polygon(A, B, C)
P = intersect(line(A, C), rotate(line(B, A), B, angle(A, C, B)))
Q = intersect(line(A, C), rotate(line(B, A), B, -angle(A, C, B)))
D = intersect(line(B, Q), circle(P, B), other(B))
w = circumcircle(A, B, C) [color=blue]
R = intersect(ray(A, D), w, other(A))
s_1 = segment(P, C) [color=gray]
s_2 = segment(P, B) [color=gray]
s_3 = segment(P, D) [color=gray]
s_4 = segment(B, Q) [color=gray]
s_5 = segment(A, R) [color=teal]
s_6 = segment(Q, R) [color=teal]

claim QB = QR
