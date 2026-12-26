@version 2
@writeup "## IGO 2026 Intermediate P1\n\nLet $\\omega$ be a circle with center $O$ and $C$ be a point on $\\omega$. Let a circle passing through $O$ intersect $\\omega$ at two distinct points $A$ and $B$. Prove that if the line $BC$ meets the circumcircle of triangle $OAB$ again at $E$, and $AB$ meets the line $OE$ at $P$, then the circumcircle of triangle $EPC$ is tangent to the line $OC$.\n"
@title "IGO 2026 Intermediate P1"
# A circle through the center and a secant through B

O = (0, 0)
ω = circle(O, 5) [color=blue, label="ω"]
C = on(ω, 346)
A = on(ω, 57)
B = on(ω, 308)
u = circumcircle(O, A, B) [color=teal]
E = intersect(u, line(B, C), other(B))
b = segment(B, E)
a = segment(A, B)
e = segment(O, E)
P = intersect(line(A, B), line(O, E))
v = circumcircle(E, P, C) [color=purple]
l = line(O, C) [color=gray]

claim tangent(OC, v)
