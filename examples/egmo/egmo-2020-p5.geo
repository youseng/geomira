@version 2
@writeup "## EGMO 2020 P5\n\nConsider the triangle $ABC$ with $\\angle BCA > 90^{\\circ}$. The circumcircle $\\Gamma$ of $ABC$ has radius $R$. There is a point $P$ in the interior of the line segment $AB$ such that $PB = PC$ and the length of $PA$ is $R$. The perpendicular bisector of $PB$ intersects $\\Gamma$ at the points $D$ and $E$.\n\nProve that $P$ is the incentre of triangle $CDE$.\n"
@title "EGMO 2020 P5"
# Two equal lengths and a perpendicular bisector

O = (0, 0) [hidden]
Γ = circle(O, 5) [color=blue, label="Γ"]
R = radius(Γ)
A = on(Γ, 180)
B = on(Γ, 308)
P = homothety(B, A, R / dist(A, B))
C = reflect(B, line(O, P))
abc = polygon(A, B, C)
s = segment(P, C) [color=teal]
h = perp_bisector(P, B) [color=gray]
D = intersect(Γ, h, along(-))
E = intersect(Γ, h, other(D))
cde = polygon(C, D, E) [color=purple]
