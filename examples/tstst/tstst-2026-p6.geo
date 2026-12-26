@version 2
@writeup "## USA TSTST 2026 P6\n\nLet $ABC$ be a triangle with circumcircle $\\Gamma$ and let $S$ be a point inside triangle $ABC$. Let $P \\neq S$ be the second intersection of line $AS$ with the circumcircle of $BCS$.\n\nLet $T \\neq A$ be a variable point on $\\Gamma$, and let $Q \\neq A$ and $R \\neq A$ be the second intersections of line $AT$ with the circumcircles of $ABP$ and $ACP$, respectively. Let $\\omega$ be the circumcircle of $PQR$. Show that, as $T$ varies along $\\Gamma$, the intersection(s) of line $ST$ with $\\omega$ lie on two fixed circles (excluding cases where $\\omega$ is undefined).\n"
@title "USA TSTST 2026 P6"
# A moving chord and two intersections with a variable circle
# Source: https://github.com/usa-tst-public/USA-TST-Archive/blob/bc728288790e62c16a0026a11ab4cc1b034519ac/TSTST2026Problems.pdf

A = (-3.25, 8.25)
B = (-4, 0)
C = (4, 0)
abc = polygon(A, B, C)
Γ = circumcircle(A, B, C) [color=blue, label="Γ"]
S = (-1, 3)
u = circumcircle(B, C, S) [color=gray]
P = intersect(line(A, S), u, other(S))
ap = segment(A, P)
T = on(Γ, 82) [color=blue]
g = line(A, T)
v = circumcircle(A, B, P) [color=gray, dash=dashed]
w = circumcircle(A, C, P) [color=gray, dash=dashed]
Q = intersect(g, v, other(A))
R = intersect(g, w, other(A))
ω = circumcircle(P, Q, R) [color=teal]
name = text(on(ω, 67), "ω") [color=teal, label_angle=67, label_dist=15]
l = line(S, T) [color=purple]
X = intersect(l, ω, along(+)) [color=purple, label=""]
Y = intersect(l, ω, other(X)) [color=purple, label=""]
