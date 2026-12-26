@version 2
@writeup "## RMM 2019 P2\n\nLet $ABCD$ be an isosceles trapezium with $AB$ parallel to $DC$. Let $E$ be the midpoint of $AC$. Denote by $\\Gamma$ and $\\Omega$ the circumcircles of triangles $ABE$ and $CDE$, respectively. The tangent to $\\Gamma$ at $A$ and the tangent to $\\Omega$ at $D$ intersect at $P$. Prove that $PE$ is tangent to $\\Omega$.\n\n(The trapezium $ABCD$ with $AB$ parallel to $DC$ is isosceles if $\\angle BCD = \\angle CDA$.)\n"
@title "RMM 2019 P2"
# The two circumcircles in an isosceles trapezium

A = (-5, 0)
B = (5, 0)
D = (-1.3, 6.9)
C = reflect(D, perp_bisector(A, B))
q = polygon(A, B, C, D)
E = midpoint(A, C)
s = segment(A, C)
Γ = circumcircle(A, B, E) [color=blue, label="Γ"]
Ω = circumcircle(C, D, E) [color=teal, label="Ω"]
a = tangent(A, Γ) [color=blue]
b = tangent(D, Ω) [color=teal]
P = intersect(a, b)
m = line(P, E) [color=purple]

claim tangent(m, Ω)
