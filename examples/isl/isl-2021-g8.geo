@version 2
@writeup "## ISL 2021 G8\n\nLet $\\omega$ be the circumcircle of a triangle $ABC$, and let $\\Omega_A$ be its excircle which is tangent to the segment $BC$. Let $X$ and $Y$ be the intersection points of $\\omega$ and $\\Omega_A$. Let $P$ and $Q$ be the projections of $A$ onto the tangent lines to $\\Omega_A$ at $X$ and $Y$, respectively. The tangent line at $P$ to the circumcircle of the triangle $APX$ intersects the tangent line at $Q$ to the circumcircle of the triangle $AQY$ at a point $R$.\n\nProve that $AR\\perp BC$.\n"
@title "ISL 2021 G8"
# Projections onto the tangents of an excircle

A = (-1.3, 6)
B = (-4, 0)
C = (4, 0)
abc = polygon(A, B, C)
ω = circumcircle(A, B, C) [color=blue, label="ω"]
Ω_A = excircle(A, B, C) [color=teal, label="Ω_A"]
X = intersect(ω, Ω_A, orient(+))
Y = intersect(ω, Ω_A, other(X)) [label_angle=0, label_dist=10]
x = tangent(X, Ω_A) [color=gray]
y = tangent(Y, Ω_A) [color=gray]
P = foot(A, x)
Q = foot(A, y)
s_1 = segment(A, P) [color=gray, dash=dashed]
s_2 = segment(A, Q) [color=gray, dash=dashed]
u = diameter_circle(A, X) [color=blue]
v = diameter_circle(A, Y) [color=teal]
p = tangent(P, u) [color=purple]
q = tangent(Q, v) [color=purple]
R = intersect(p, q)
s_3 = segment(A, R) [color=purple]

claim AR ⟂ BC
