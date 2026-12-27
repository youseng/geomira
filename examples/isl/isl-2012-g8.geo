@version 2
@writeup "## ISL 2012 G8\n\nLet $ABC$ be a triangle with circumcircle $\\omega$ and $\\ell$ a line without common points with $\\omega$. Denote by $P$ the foot of the perpendicular from the center of $\\omega$ to $\\ell$. The side-lines $BC,CA,AB$ intersect $\\ell$ at the points $X,Y,Z$ different from $P$.\n\nProve that the circumcircles of the triangles $AXP,BYP$ and $CZP$ have a common point different from $P$ or are mutually tangent at $P$.\n"
@title "ISL 2012 G8"
# Three circumcircles on an exterior transversal

A = (-1, 6)
B = (-4, 0)
C = (4, 0)
abc = polygon(A, B, C)
ω = circumcircle(A, B, C) [color=gray, label="ω"]
O = center(ω)
# Move P outside ω. Keep all three cuts finite and different from P.
P = (5.775, 3.675) [label_angle=120, label_dist=9]
m = perp(P, line(O, P)) [color=gray, label="ℓ"]
a = line(B, C) [color=gray]
b = line(C, A) [color=gray]
c = line(A, B) [color=gray]
X = intersect(a, m)
Y = intersect(b, m)
Z = intersect(c, m)
s_1 = segment(O, P) [color=gray, dash=dashed]
u = circumcircle(A, X, P) [color=blue]
v = circumcircle(B, Y, P) [color=teal]
z = circumcircle(C, Z, P) [color=purple]
