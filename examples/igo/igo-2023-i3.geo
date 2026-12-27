@version 2
@writeup "## IGO 2023 Intermediate P3\n\nLet $\\omega$ be the circumcircle of the triangle $ABC$ with $\\angle B = 3\\angle C$. The internal angle bisector of $\\angle A$, intersects $\\omega$ and $BC$ at $M$ and $D$, respectively. Point $E$ lies on the extension of the line $MC$ from $M$ such that $ME$ is equal to the radius of $\\omega$. Prove that circumcircles of triangles $ACE$ and $BDM$ are tangent.\n"
@title "IGO 2023 Intermediate P3"
# A triple angle and a radius on an extended chord
# Use 0° < γ < 45°. Both endpoints collapse the triangle.

B = (-4, 0)
C = (4, 0)
γ = param(0, 45, 27)
A = intersect(rotate(ray(B, C), B, 3 * γ), rotate(ray(C, B), C, -γ))
abc = polygon(A, B, C)
ω = circumcircle(A, B, C) [color=gray, label="ω"]
a = bisector(B, A, C) [hidden]
M = intersect(a, ω, other(A))
D = intersect(a, segment(B, C))
am = segment(A, M) [color=purple]
E = divide(M, C, -radius(ω) / dist(M, C))
ce = segment(C, E) [color=gray]
u = circumcircle(A, C, E) [color=blue]
v = circumcircle(B, D, M) [color=teal]

claim tangent(u, v)
