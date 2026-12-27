@version 2
@writeup "## USA TST 2020 P2\n\nTwo circles $\\Gamma_1$ and $\\Gamma_2$ have common external tangents $\\ell_1$ and $\\ell_2$ meeting at $T$. Suppose $\\ell_1$ touches $\\Gamma_1$ at $A$ and $\\ell_2$ touches $\\Gamma_2$ at $B$. A circle $\\Omega$ through $A$ and $B$ intersects $\\Gamma_1$ again at $C$ and $\\Gamma_2$ again at $D$, such that quadrilateral $ABCD$ is convex. Suppose lines $AC$ and $BD$ meet at point $X$, while lines $AD$ and $BC$ meet at point $Y$. Show that $T, X, Y$ are collinear.\n"
@title "USA TST 2020 P2"
# Two external tangents and an auxiliary circle
# Vary the smaller or larger radius with the point beyond V. Keep two external tangents, a finite T and ABCD convex.
# Source: https://web.evanchen.cc/exams/IMO-2020-TST.pdf

U = (-3, 0) [label="", color=gray]
V = (3, 0) [label="", color=gray]
Γ_1 = circle(U, 6) [color=blue]
R_0 = on(ray(V, reflect(U, V)), 17/24) [label="", color=teal]
Γ_2 = circle(V, R_0) [color=teal]
l_1 = tangent(Γ_1, Γ_2, along(-), orient(+)) [color=gray, label="ℓ_1", label_angle=23, label_dist=26]
l_2 = tangent(Γ_1, Γ_2, along(-), orient(-)) [color=gray, label="ℓ_2", label_angle=335, label_dist=51]
T = intersect(l_1, l_2)
A = foot(U, l_1) [label_angle=135]
B = foot(V, l_2)
name_1 = text(rotate(A, U, 94), "Γ₁") [color=blue, label_angle=165, label_dist=15]
name_2 = text(rotate(B, V, 89), "Γ₂") [color=teal, label_angle=20, label_dist=15]
L = on(perp_bisector(A, B), 1/2) [label=""]
Ω = circle(L, A) [color=purple, label="Ω"]
C = intersect(Ω, Γ_1, other(A))
D = intersect(Ω, Γ_2, other(B)) [label_angle=0, label_dist=9]
q = polygon(A, B, C, D)
ac = segment(A, C)
bd = segment(B, D)
X = intersect(ac, bd) [label_angle=0, label_dist=9]
Y = intersect(line(A, D), line(B, C))
dy = segment(D, Y) [color=gray]
cy = segment(C, Y) [color=gray]
ty = line(T, Y) [color=purple]
# Move the center of Ω along the perpendicular bisector of AB.

claim T, X, Y collinear
