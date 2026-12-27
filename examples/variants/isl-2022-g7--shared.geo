@version 2
@writeup "## ISL 2022 G7\n\nLet $ABC$ and $A'B'C'$ be two triangles having the same circumcircle $\\omega$, and the same orthocentre $H$. Let $\\Omega$ be the circumcircle of the triangle determined by the lines $AA'$, $BB'$ and $CC'$.\n\nProve that $H$, the centre of $\\omega$, and the centre of $\\Omega$ are collinear.\n"
@title "ISL 2022 G7"
# Shared vertex
# This case allows B = H = A′. Rotate the diameter B′C′ while keeping the three joins distinct with a finite triangle of intersections.

A = (-4, 0)
C = (4, 0)
B = on(diameter_circle(A, C), 90) [label="B=H=A′"]
abc = polygon(A, B, C)
ω = circumcircle(A, B, C) [color=blue, label="ω"]
H = orthocenter(A, B, C) [hidden]
O = center(ω)
A' = orthocenter(A, B, C) [hidden]
B' = on(ω, 30)
C' = reflect(B', O)
q = polygon(A', B', C') [color=teal]
a = line(A, A') [color=gray]
b = line(B, B') [color=gray]
c = line(C, C') [color=gray]
X = intersect(b, c)
Y = intersect(c, a)
Z = intersect(a, b)
Ω = circumcircle(X, Y, Z) [color=purple, label="Ω"]
K = center(Ω)

claim H, O, K collinear
