@version 2
@writeup "## ISL 2020 G7\n\nLet $P$ be a point on the circumcircle of an acute-angled triangle $ABC$. Let $D$, $E$, and $F$ be the reflections of $P$ in the midlines of triangle $ABC$ parallel to $BC$, $CA$, and $AB$, respectively. Denote by $\\omega_A$, $\\omega_B$, and $\\omega_C$ the circumcircles of triangles $ADP$, $BEP$, and $CFP$, respectively. Denote by $\\omega$ the circumcircle of the triangle formed by the perpendicular bisectors of segments $AD$, $BE$ and $CF$.\n\nShow that $\\omega_A$, $\\omega_B$, $\\omega_C$, and $\\omega$ have a common point.\n"
@title "ISL 2020 G7"
# Reflections across the three midlines

A = (1, 6)
B = (-4, 0)
C = (4, 0)
abc = polygon(A, B, C)
w = circumcircle(A, B, C) [color=gray]
P = on(w, 156)
M_a = midpoint(B, C) [hidden]
M_b = midpoint(A, C) [hidden]
M_c = midpoint(A, B) [hidden]
a = line(M_c, M_b) [color=gray, dash=dashed]
b = line(M_a, M_c) [color=gray, dash=dashed]
c = line(M_b, M_a) [color=gray, dash=dashed]
D = reflect(P, a)
E = reflect(P, b)
F = reflect(P, c)
ω_A = circumcircle(A, D, P) [color=blue]
ω_B = circumcircle(B, E, P) [color=teal]
ω_C = circumcircle(C, F, P) [color=orange]
u = perp_bisector(A, D) [color=gray]
v = perp_bisector(B, E) [color=gray]
z = perp_bisector(C, F) [color=gray]
X = intersect(u, v)
Y = intersect(v, z)
Z = intersect(z, u)
ω = circumcircle(X, Y, Z) [color=purple]

claim on(intersect(ω_A, ω_B, other(P)), ω_C)
claim on(intersect(ω_A, ω_B, other(P)), ω)
