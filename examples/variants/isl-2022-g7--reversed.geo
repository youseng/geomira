@version 2
@writeup "## ISL 2022 G7\n\nLet $ABC$ and $A'B'C'$ be two triangles having the same circumcircle $\\omega$, and the same orthocentre $H$. Let $\\Omega$ be the circumcircle of the triangle determined by the lines $AA'$, $BB'$ and $CC'$.\n\nProve that $H$, the centre of $\\omega$, and the centre of $\\Omega$ are collinear.\n"
@title "ISL 2022 G7"
# Reversed chord labels
# Swap B′ and C′ and recompute all three joins. Keep the chord endpoints distinct and the join triangle finite and nondegenerate.

A = (1, 5)
B = (-5, 0)
C = (4, 0)
abc = polygon(A, B, C)
ω = circumcircle(A, B, C) [color=blue, label="ω"]
H = orthocenter(A, B, C)
O = center(ω)
A' = on(ω, 253)
M = translate(O, A', midpoint(A', H)) [hidden]
u = perp(M, line(A', H)) [hidden]
B' = intersect(u, ω, along(-))
C' = intersect(u, ω, other(B'))
q = polygon(A', B', C') [color=teal]
a = line(A, A') [color=gray]
b = line(B, B') [color=gray]
c = line(C, C') [color=gray]
X = intersect(b, c)
Y = intersect(c, a) [label_angle=180, label_dist=8]
Z = intersect(a, b) [label_angle=0, label_dist=10]
Ω = circumcircle(X, Y, Z) [color=purple, label="Ω"]
K = center(Ω) [label_angle=180, label_dist=9]

claim H, O, K collinear
