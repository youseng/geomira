@version 2
@writeup "## ISL 2022 G7\n\nLet $ABC$ and $A'B'C'$ be two triangles having the same circumcircle $\\omega$, and the same orthocentre $H$. Let $\\Omega$ be the circumcircle of the triangle determined by the lines $AA'$, $BB'$ and $CC'$.\n\nProve that $H$, the centre of $\\omega$, and the centre of $\\Omega$ are collinear.\n"
@title "ISL 2022 G7"
# Two triangles with a shared orthocentre

A = (1, 5)
B = (-5, 0)
C = (4, 0)
abc = polygon(A, B, C)
ω = circumcircle(A, B, C) [color=blue, label="ω"]
H = orthocenter(A, B, C)
O = center(ω)
A_1 = on(ω, 253)
M = translate(O, A_1, midpoint(A_1, H)) [hidden]
u = perp(M, line(A_1, H)) [hidden]
B_1 = intersect(u, ω, along(+))
C_1 = intersect(u, ω, other(B_1))
q = polygon(A_1, B_1, C_1) [color=teal]
a = line(A, A_1) [color=gray]
b = line(B, B_1) [color=gray]
c = line(C, C_1) [color=gray]
X = intersect(b, c)
Y = intersect(c, a)
Z = intersect(a, b)
Ω = circumcircle(X, Y, Z) [color=purple, label="Ω"]
K = center(Ω)
