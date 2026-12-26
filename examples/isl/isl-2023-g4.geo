@version 2
@writeup "## ISL 2023 G4\n\nLet $ABC$ be an acute-angled triangle with $AB<AC$. Denote its circumcircle by $\\Omega$ and denote the midpoint of arc $CAB$ by $S$. Let the perpendicular from $A$ to $BC$ meet $BS$ and $\\Omega$ at $D$ and $E\\ne A$ respectively. Let the line through $D$ parallel to $BC$ meet line $BE$ at $L$ and denote the circumcircle of triangle $BDL$ by $\\omega$. Let $\\omega$ meet $\\Omega$ again at $P\\ne B$.\n\nProve that the line tangent to $\\omega$ at $P$, and line $BS$ intersect on the internal bisector of $\\angle BAC$.\n"
@title "ISL 2023 G4"
# An arc midpoint and a tangent

A = (-11/5, 11/2)
B = (-4, 0) [label_angle=265, label_dist=12]
C = (4, 0)
abc = polygon(A, B, C)
Ω = circumcircle(A, B, C) [color=blue, label="Ω"]
S = intersect(perp_bisector(B, C), Ω, same_side(A, line(B, C)))
s = line(B, S) [color=gray]
h = perp(A, line(B, C)) [color=gray]
D = intersect(h, s) [label_angle=315]
E = intersect(h, Ω, other(A))
l = parallel(D, line(B, C)) [color=gray]
e = line(B, E) [color=gray]
L = intersect(l, e) [label_angle=225]
ω = circumcircle(B, D, L) [color=teal, label="ω", label_angle=195, label_dist=7]
P = intersect(ω, Ω, other(B))
t = tangent(P, ω) [color=purple]
a = bisector(B, A, C) [color=purple]

claim t, BS, a concurrent
