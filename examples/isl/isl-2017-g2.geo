@version 2
@writeup "## ISL 2017 G2\n\nLet $R$ and $S$ be distinct points on circle $\\Omega$, and let $t$ denote the tangent line to $\\Omega$ at $R$. Point $R'$ is the reflection of $R$ with respect to $S$. A point $I$ is chosen on the smaller arc $RS$ of $\\Omega$ so that the circumcircle $\\Gamma$ of triangle $ISR'$ intersects $t$ at two different points. Denote by $A$ the common point of $\\Gamma$ and $t$ that is closest to $R$. Line $AI$ meets $\\Omega$ again at $J$.\n\nShow that $JR'$ is tangent to $\\Gamma$.\n"
@title "ISL 2017 G2"
# A reflected endpoint and an arc point

O = (0, 0) [hidden]
Ω = circle(O, 4) [color=blue, label="Ω", label_angle=225]
R = on(Ω, 0)
S = on(Ω, 102)
t = tangent(R, Ω) [color=gray, label="t"]
R' = reflect(R, S)
s_1 = segment(R, R') [color=gray]
I = on(Ω, 68)
Γ = circumcircle(I, S, R') [color=teal, label="Γ"]
A = intersect(Γ, t, near(R))
a = line(A, I) [color=gray]
J = intersect(a, Ω, other(I))
m = line(J, R') [color=purple]

claim tangent(JR', Γ)
