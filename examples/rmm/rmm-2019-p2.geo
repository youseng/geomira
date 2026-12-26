@version 2
@writeup "## RMM 2019 P2\n\nLet $ABCD$ be an isosceles trapezoid with $AB \\| CD$. Let $E$ be the midpoint of $AC$. Denote by $\\omega$ and $\\Omega$ the circumcircles of the triangles $ABE$ and $CDE$, respectively. Let $P$ be the crossing point of the tangent to $\\omega$ at $A$ with the tangent to $\\Omega$ at $D$. Prove that $PE$ is tangent to $\\Omega$.\n"
@title "RMM 2019 P2"
# The two circumcircles in an isosceles trapezoid

A = (-5, 0)
B = (5, 0)
D = (-1.3, 6.9)
C = reflect(D, perp_bisector(A, B))
q = polygon(A, B, C, D)
E = midpoint(A, C)
s = segment(A, C)
ω = circumcircle(A, B, E) [color=blue, label="ω"]
Ω = circumcircle(C, D, E) [color=teal, label="Ω"]
a = tangent(A, ω) [color=blue]
b = tangent(D, Ω) [color=teal]
P = intersect(a, b)
m = line(P, E) [color=purple]

claim tangent(m, Ω)
