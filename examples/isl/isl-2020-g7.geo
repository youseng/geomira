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
a = line(midpoint(A, B), midpoint(A, C)) [color=gray, dash=dashed]
b = line(midpoint(B, C), midpoint(A, B)) [color=gray, dash=dashed]
c = line(midpoint(A, C), midpoint(B, C)) [color=gray, dash=dashed]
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
