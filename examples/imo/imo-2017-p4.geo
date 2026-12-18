@version 2
@writeup "## IMO 2017 P4\n\nOn a circle $\\Omega$, pick distinct points $R,S$ that are not diametrically opposite. Draw the tangent $\\ell$ at $R$, and extend $RS$ to $T$ with $RS=ST$.\n\nChoose $J$ on the minor arc $RS$ so that the circle $\\Gamma$ through $J,S,T$ cuts $\\ell$ twice. Of those two intersections let $A$ be the one nearer $R$. The second intersection of $AJ$ with $\\Omega$ is $K$.\n\nShow that $KT$ touches $\\Gamma$.\n"
@title "IMO 2017 P4"

O = (0, 0) [hidden]
Ω = circle(O, 4) [color=blue, label="Ω", label_angle=225]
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
