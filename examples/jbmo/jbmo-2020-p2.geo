@version 2
@writeup "## JBMO 2020 P2\n\nLet $\\triangle ABC$ be a right-angled triangle with $\\angle BAC = 90^{\\circ}$ and let $E$ be the foot of the perpendicular from $A$ on $BC$. Let $Z \\ne A$ be a point on the line $AB$ with $AB = BZ$. Let $(c)$ be the circumcircle of the triangle $\\triangle AEZ$. Let $D$ be the second point of intersection of $(c)$ with $ZC$ and let $F$ be the antidiametric point of $D$ with respect to $(c)$. Let $P$ be the point of intersection of the lines $FE$ and $CZ$. If the tangent to $(c)$ at $Z$ meets $PA$ at $T$, prove that the points $T$, $E$, $B$, $Z$ are concyclic.\n"
@title "JBMO 2020 P2"
# A diameter and a tangent at the reflected point

A = (0, 0)
B = (4, 0)
C = on(perp(A, line(A, B)), 59/40)
abc = polygon(A, B, C)
E = foot(A, B, C)
h = segment(A, E) [color=gray]
Z = homothety(A, B, -1) [label_angle=345]
z = segment(B, Z)
c = circumcircle(A, E, Z) [color=blue, label="c"]
D = intersect(c, line(Z, C), other(Z)) [label_angle=105]
d = segment(Z, C)
O = circumcenter(A, E, Z) [hidden]
F = homothety(D, O, -1)
f = segment(D, F) [color=gray]
P = intersect(line(F, E), line(C, Z))
e = segment(F, P) [color=teal]
T = intersect(perp(Z, line(O, Z)), line(P, A)) [label_angle=90]
t = segment(Z, T) [color=purple]
p = segment(A, T) [color=purple]

claim TEBZ cyclic
