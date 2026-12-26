@version 2
@writeup "## USA TST 2021 P2\n\nPoints $A, V_1, V_2, B, U_2, U_1$ lie fixed on a circle $\\Gamma$, in that order, and such that $BU_2>AU_1>BV_2>AV_1$.\n\nLet $X$ be a variable point on the arc $V_1V_2$ of $\\Gamma$ not containing $A$ or $B$. Line $XA$ meets line $U_1V_1$ at $C$, while line $XB$ meets line $U_2V_2$ at $D$. Let $O$ and $\\rho$ denote the circumcenter and circumradius of $\\triangle XCD$, respectively.\n\nProve there exists a fixed point $K$ and a real number $c$, independent of $X$, for which $OK^2-\\rho^2=c$ always holds regardless of the choice of $X$.\n"
@title "USA TST 2021 P2"
# A moving point and the circumcircle of two intersections
# Source: https://web.evanchen.cc/exams/IMO-2021-TST.pdf

Γ = circle((0, 0), 4) [color=gray, label="Γ"]
A = on(Γ, 31)
V_1 = on(Γ, 77)
V_2 = on(Γ, 158)
B = on(Γ, 219)
U_2 = on(Γ, 296)
U_1 = on(Γ, 324)
X = on(Γ, 112)
xa = segment(X, A) [color=blue]
xb = segment(X, B) [color=blue]
u = segment(U_1, V_1) [color=teal]
v = segment(U_2, V_2) [color=teal]
C = intersect(line(X, A), line(U_1, V_1))
D = intersect(line(X, B), line(U_2, V_2))
cd = segment(C, D)
w = circumcircle(X, C, D) [color=purple]
O = center(w)
ρ = radius(w)
oc = segment(O, C) [color=purple, dash=dashed]
# Slide X along the arc between V_1 and V_2 that avoids A and B.
