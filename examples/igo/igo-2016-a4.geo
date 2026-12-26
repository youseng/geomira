@version 2
@writeup "## IGO 2016 Advanced P4\n\nIn a convex quadrilateral $ABCD$, the lines $AB$ and $CD$ meet at point $E$ and the lines $AD$ and $BC$ meet at point $F$. Let $P$ be the intersection point of diagonals $AC$ and $BD$. Suppose that $\\omega_1$ is a circle passing through $D$ and tangent to $AC$ at $P$. Also suppose that $\\omega_2$ is a circle passing through $C$ and tangent to $BD$ at $P$. Let $X$ be the intersection point of $\\omega_1$ and $AD$, and $Y$ be the intersection point of $\\omega_2$ and $BC$. Suppose that the circles $\\omega_1$ and $\\omega_2$ intersect each other in $Q$ for the second time.\n\nProve that the perpendicular from $P$ to the line $EF$ passes through the circumcenter of triangle $XQY$.\n"
@title "IGO 2016 Advanced P4"
# Two circles tangent to the diagonals at their intersection

A = (-2, 3)
B = (1.6, 1.9)
C = (2.2, -1.1)
D = (-5.8, -1.7)
q = polygon(A, B, C, D)
E = intersect(line(A, B), line(C, D))
F = intersect(line(A, D), line(B, C))
s_1 = segment(B, E) [color=gray]
s_2 = segment(C, E) [color=gray]
s_3 = segment(A, F) [color=gray]
s_4 = segment(B, F) [color=gray]
s_5 = segment(E, F)
s_6 = segment(A, C)
s_7 = segment(B, D)
P = intersect(s_6, s_7)
O_1 = intersect(perp(P, s_6), perp_bisector(P, D)) [hidden]
O_2 = intersect(perp(P, s_7), perp_bisector(P, C)) [hidden]
ω_1 = circle(O_1, P) [color=blue, label="ω_1", label_angle=178, label_dist=25]
ω_2 = circle(O_2, P) [color=teal, label="ω_2", label_angle=332, label_dist=20]
X = intersect(ω_1, line(A, D), other(D))
Y = intersect(ω_2, line(B, C), other(C))
Q = intersect(ω_1, ω_2, other(P))
g = perp(P, s_5) [color=purple]
O = circumcenter(X, Q, Y)
u = circumcircle(X, Q, Y) [color=purple, dash=dashed]

claim O on g
