@version 2
@writeup "## EGMO 2018 P1\n\nLet $ABC$ be a triangle with $CA=CB$ and $\\angle ACB=120^{\\circ}$, and let $M$ be the midpoint of $AB$. Let $P$ be a variable point on the circumcircle of $ABC$, and let $Q$ be the point on the segment $CP$ such that $QP=2 QC$. It is given that the line through $P$ and perpendicular to $AB$ intersects the line $MQ$ at a unique point $N$.\n\nProve that there exists a fixed circle such that $N$ lies on this circle for all possible positions of $P$.\n"
@title "EGMO 2018 P1"
# A variable chord in an isosceles triangle

C = (0, 2)
A = (-2 * sqrt(3), 0)
B = rotate(A, C, 120)
M = midpoint(A, B)
abc = polygon(A, B, C)
ω = circumcircle(A, B, C) [color=blue]
P = on(ω, 188)
Q = homothety(P, C, 1/3)
c = segment(C, P) [color=purple]
u = perp(P, line(A, B)) [color=gray]
v = line(M, Q) [color=teal]
N = intersect(u, v) [color=orange]
