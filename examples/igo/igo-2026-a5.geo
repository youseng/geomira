@version 2
@writeup "## IGO 2026 Advanced P5\n\nLet $ABC$ be a triangle with $AB < AC$ and circumcircle $\\Gamma$. The bisector of $\\angle BAC$ meets the side $BC$ at $D$, and $E$ is a point on the ray $AB$ such that $\\angle ADE = 90^\\circ$. Let $F$ be a point on the segment $AB$ such that $2AF = AC$. Let $\\Omega$ be the circumcircle of triangle $DEF$, and suppose that $\\Gamma$ and $\\Omega$ intersect at two distinct points $X$ and $Y$. Prove that if the tangents to $\\Omega$ at $X$ and $Y$ intersect at $Z$, then $CZ \\parallel DE$.\n"
@title "IGO 2026 Advanced P5"
# An angle bisector and tangents at two intersections

A = (-1.9, 10.2)
B = (-4, 0)
C = (4, 0)
abc = polygon(A, B, C)
Γ = circumcircle(A, B, C) [color=blue, label="Γ"]
D = intersect(bisector(B, A, C), segment(B, C)) [label_angle=125, label_dist=12]
E = intersect(ray(A, B), perp(D, line(A, D))) [label_angle=210, label_dist=8]
F = homothety(B, A, dist(A, C)/(2*dist(A, B)))
d = segment(A, D) [color=gray]
b = segment(B, E)
e = segment(D, E) [color=purple]
r = mark_right(A, D, E)
Ω = circumcircle(D, E, F) [color=teal, label="Ω"]
O = circumcenter(D, E, F) [hidden]
X = intersect(Γ, Ω, orient(+)) [label_angle=267, label_dist=14]
Y = intersect(Γ, Ω, other(X))
Z = intersect(perp(X, line(O, X)), perp(Y, line(O, Y))) [label_angle=225]
x = segment(X, Z)
y = segment(Y, Z)
z = segment(C, Z) [color=purple]

claim CZ ∥ DE
