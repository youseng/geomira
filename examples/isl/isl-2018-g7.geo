@version 2
@writeup "## ISL 2018 G7\n\nLet $O$ be the circumcentre, and $\\Omega$ be the circumcircle of an acute-angled triangle $ABC$. Let $P$ be an arbitrary point on $\\Omega$, distinct from $A$, $B$, $C$, and their antipodes in $\\Omega$. Denote the circumcentres of the triangles $AOP$, $BOP$, and $COP$ by $O_A$, $O_B$, and $O_C$, respectively. The lines $\\ell_A$, $\\ell_B$, and $\\ell_C$ perpendicular to $BC$, $CA$, and $AB$ pass through $O_A$, $O_B$, and $O_C$, respectively.\n\nProve that the circumcircle of the triangle formed by $\\ell_A$, $\\ell_B$, and $\\ell_C$ is tangent to the line $OP$.\n"
@title "ISL 2018 G7"
# Circumcentres around a point on a circle

A = (-1, 8)
B = (-4, 0)
C = (4, 0)
abc = polygon(A, B, C)
Ω = circumcircle(A, B, C) [color=blue, label="Ω"]
O = center(Ω)
P = on(Ω, 200)
s_1 = segment(P, A) [color=gray, dash=dashed]
s_2 = segment(P, B) [color=gray, dash=dashed]
s_3 = segment(P, C) [color=gray, dash=dashed]
O_A = circumcenter(A, O, P)
O_B = circumcenter(B, O, P)
O_C = circumcenter(C, O, P)
a = perp(O_A, line(B, C)) [color=teal]
b = perp(O_B, line(C, A)) [color=teal]
c = perp(O_C, line(A, B)) [color=teal]
X = intersect(b, c)
Y = intersect(c, a) [label_angle=0, label_dist=10]
Z = intersect(a, b)
u = circumcircle(X, Y, Z) [color=purple]
m = line(O, P) [color=blue]

claim tangent(u, OP)
