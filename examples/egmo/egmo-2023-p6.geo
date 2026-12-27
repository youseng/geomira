@version 2
@writeup "## EGMO 2023 P6\n\nLet $ABC$ be a triangle with circumcircle $\\Omega$. Let $S_{b}$ and $S_{c}$ respectively denote the midpoints of the arcs $AC$ and $AB$ that do not contain the third vertex. Let $N_{a}$ denote the midpoint of arc $BAC$ (the arc $BC$ containing $A$). Let $I$ be the incentre of $ABC$. Let $\\omega_{b}$ be the circle that is tangent to $AB$ and internally tangent to $\\Omega$ at $S_{b}$, and let $\\omega_{c}$ be the circle that is tangent to $AC$ and internally tangent to $\\Omega$ at $S_{c}$. Show that the line $IN_{a}$, and the line through the intersections of $\\omega_{b}$ and $\\omega_{c}$, meet on $\\Omega$.\n\nThe incentre of a triangle is the centre of its incircle, the circle inside the triangle that is tangent to all three sides.\n"
@title "EGMO 2023 P6"
# Three arc midpoints and two internally tangent circles

A = (-3, 7.7)
B = (-4, 0)
C = (4, 0)
abc = polygon(A, B, C)
Ω = circumcircle(A, B, C) [color=blue, label="Ω", label_angle=125, label_dist=23]
O = circumcenter(A, B, C) [hidden]
I = incenter(A, B, C)
S_b = intersect(Ω, perp_bisector(A, C), opposite_side(B, line(A, C)))
S_c = intersect(Ω, perp_bisector(A, B), opposite_side(C, line(A, B)))
N_a = intersect(Ω, perp_bisector(B, C), same_side(A, line(B, C)))
T_b = intersect(line(S_b, S_c), line(A, B)) [hidden]
T_c = intersect(line(S_b, S_c), line(A, C)) [hidden]
U = intersect(line(O, S_b), perp(T_b, line(A, B))) [hidden]
V = intersect(line(O, S_c), perp(T_c, line(A, C))) [hidden]
ω_b = circle(U, S_b) [color=teal, label="ω_b"]
ω_c = circle(V, S_c) [color=purple, label="ω_c", label_angle=180, label_dist=7]
X = intersect(ω_b, ω_c, orient(+)) [label="", width=2]
Y = intersect(ω_b, ω_c, other(X)) [label="", width=2]
g = line(X, Y) [color=gray]
h = line(I, N_a) [color=gray]
T = intersect(h, Ω, other(N_a)) [hidden]

claim XYT collinear
