@version 2
@writeup "## RMM 2018 P6\n\nFix a circle $\\Gamma$, a line $\\ell$ tangent to $\\Gamma$, and another circle $\\Omega$ disjoint from $\\ell$ such that $\\Gamma$ and $\\Omega$ lie on opposite sides of $\\ell$. The tangents to $\\Gamma$ from a variable point $X$ on $\\Omega$ cross $\\ell$ at $Y$ and $Z$. Prove that, as $X$ traces $\\Omega$, the circle $XYZ$ is tangent to two fixed circles.\n"
@title "RMM 2018 P6"
# The moving circumcircle of a pair of tangents
# Move K to the side opposite O. Keep the radius point strictly between K and its projection. Fix both while moving X.

O = (0, 0) [hidden]
Γ = circle(O, 3) [label="Γ", color=teal, label_angle=225, label_dist=7]
H = on(Γ, 90) [hidden]
ell = tangent(H, Γ) [label="ℓ"]
K = (3, 7) [label="", color=gray]
R_0 = on(segment(K, foot(K, ell)), 1/2) [label="", color=blue]
Ω = circle(K, R_0) [label="Ω", color=blue]
X = on(Ω, 155)
a = tangent_from(X, Γ, orient(+)) [color=teal]
b = tangent_from(X, Γ, orient(-)) [color=teal]
Y = intersect(a, ell) [label_angle=315]
Z = intersect(b, ell)
u = circumcircle(X, Y, Z) [color=purple]
# Slide X around Ω.
