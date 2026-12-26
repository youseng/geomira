@version 2
@writeup "## IMO 2017 P4\n\nLet $R$ and $S$ be different points on a circle $\\Omega$ such that $RS$ is not a diameter. Let $\\ell$ be the tangent line to $\\Omega$ at $R$. Point $T$ is such that $S$ is the midpoint of the line segment $RT$. Point $J$ is chosen on the shorter arc $RS$ of $\\Omega$ so that the circumcircle $\\Gamma$ of triangle $JST$ intersects $\\ell$ at two distinct points. Let $A$ be the common point of $\\Gamma$ and $\\ell$ that is closer to $R$. Line $AJ$ meets $\\Omega$ again at $K$.\n\nProve that the line $KT$ is tangent to $\\Gamma$.\n"
@title "IMO 2017 P4"
# A tangent from a second intersection

O = (0, 0) [hidden]
Ω = circle(O, 4) [color=blue, label="Ω", label_angle=195, label_dist=9]
R = on(Ω, 0)
S = on(Ω, 102)
l = tangent(R, Ω) [color=gray, label="ℓ"]
T = reflect(R, S)
rt = segment(R, T) [color=gray]
J = on(Ω, 68)
Γ = circumcircle(J, S, T) [color=teal, label="Γ"]
A = intersect(Γ, l, near(R))
a = line(A, J) [color=gray]
K = intersect(a, Ω, other(J))
k = line(K, T) [color=purple]

claim tangent(KT, Γ)
