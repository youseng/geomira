@version 2
@writeup "## IGO 2020 Intermediate P4\n\nTriangle $\\triangle ABC$ is given. An arbitrary circle with center $J$, passing through $B$ and $C$, intersects the sides $AC$ and $AB$ at $E$ and $F$, respectively. Let $X$ be a point such that triangle $\\triangle FXB$ is similar to triangle $\\triangle EJC$ (with the same order) and the points $X$ and $C$ lie on the same side of the line $AB$. Similarly, let $Y$ be a point such that triangle $\\triangle EYC$ is similar to triangle $\\triangle FJB$ (with the same order) and the points $Y$ and $B$ lie on the same side of the line $AC$. Prove that the line $XY$ passes through the orthocenter of the triangle $\\triangle ABC$.\n"
@title "IGO 2020 Intermediate P4"
# Two similar triangles on chords through the base vertices

B = (-4, 0)
C = (4, 0)
A = (-1.5, 5.3)
abc = polygon(A, B, C)
J = on(perp_bisector(B, C), -7/80)
ω = circle(J, B) [color=gray]
E = intersect(ω, segment(A, C), other(C))
F = intersect(ω, segment(A, B), other(B))
r = dist(F, B) * dist(E, J)/dist(E, C)
s = dist(E, C) * dist(F, J)/dist(F, B)
X = intersect(circle(F, r), perp_bisector(F, B), same_side(C, line(A, B)))
Y = intersect(circle(E, s), perp_bisector(E, C), same_side(B, line(A, C)))
u = polygon(F, X, B) [color=teal]
v = polygon(E, J, C) [color=teal]
w = polygon(E, Y, C) [color=blue]
z = polygon(F, J, B) [color=blue]
H = orthocenter(A, B, C)
xy = line(X, Y) [color=purple]

claim on(H, xy)
