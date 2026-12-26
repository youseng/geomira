@version 2
@writeup "## IMO 2023 P2\n\nLet $ABC$ be an acute-angled triangle with $AB < AC$. Let $\\Omega$ be the circumcircle of $ABC$. Let $S$ be the midpoint of the arc $CB$ of $\\Omega$ containing $A$. The perpendicular from $A$ to $BC$ meets $BS$ at $D$ and meets $\\Omega$ again at $E \\ne A$. The line through $D$ parallel to $BC$ meets line $BE$ at $L$. Denote the circumcircle of triangle $BDL$ by $\\omega$. Let $\\omega$ meet $\\Omega$ again at $P \\ne B$.\n\nProve that the line tangent to $\\omega$ at $P$ meets line $BS$ on the internal angle bisector of $\\angle BAC$.\n"
@title "IMO 2023 P2"
# A point on the circumcircle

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
