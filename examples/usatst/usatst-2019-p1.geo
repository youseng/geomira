@version 2
@writeup "## USA TST 2019 P1\n\nLet $ABC$ be a triangle and let $M$ and $N$ denote the midpoints of $\\overline{AB}$ and $\\overline{AC}$, respectively. Let $X$ be a point such that $\\overline{AX}$ is tangent to the circumcircle of triangle $ABC$. Denote by $\\omega_B$ the circle through $M$ and $B$ tangent to $\\overline{MX}$, and by $\\omega_C$ the circle through $N$ and $C$ tangent to $\\overline{NX}$. Show that $\\omega_B$ and $\\omega_C$ intersect on line $BC$.\n"
@title "USA TST 2019 P1"
# Two circles tangent at the midpoints of sides
# Source: https://web.evanchen.cc/exams/IMO-2019-TST.pdf

A = (-3.5, 3.5)
B = (-4, 0)
C = (4, 0)
abc = polygon(A, B, C)
M = midpoint(A, B)
N = midpoint(A, C)
w = circumcircle(A, B, C) [color=gray]
X = on(tangent(A, w), -3/4)
ax = segment(A, X)
mx = segment(M, X) [color=teal]
nx = segment(N, X) [color=blue]
U = intersect(perp(M, line(M, X)), perp_bisector(M, B)) [hidden]
V = intersect(perp(N, line(N, X)), perp_bisector(N, C)) [hidden]
ω_B = circle(U, B) [color=teal, label="ω_B"]
ω_C = circle(V, C) [color=blue, label="ω_C"]
P = intersect(ω_B, line(B, C), other(B)) [label=""]

claim P on ω_C
