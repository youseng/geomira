@version 2
@writeup "## ISL 2019 G7\n\nThe incircle $\\omega$ of acute-angled scalene triangle $ABC$ has centre $I$ and meets sides $BC$, $CA$, and $AB$ at $D$, $E$, and $F$, respectively. The line through $D$ perpendicular to $EF$ meets $\\omega$ again at $R$. Line $AR$ meets $\\omega$ again at $P$. The circumcircles of triangles $PCE$ and $PBF$ meet again at $Q\\ne P$.\n\nProve that lines $DI$ and $PQ$ meet on the external bisector of angle $BAC$.\n"
@title "ISL 2019 G7"
# An incircle chord perpendicular to a contact chord

A = (-2, 5)
B = (-4, 0)
C = (4, 0)
abc = polygon(A, B, C)
I = incenter(A, B, C)
ω = incircle(A, B, C) [color=gray, label="ω"]
D = foot(I, B, C)
E = foot(I, C, A)
F = foot(I, A, B)
R = intersect(perp(D, line(E, F)), ω, other(D))
P = intersect(line(A, R), ω, other(R))
s_1 = segment(E, F) [color=gray]
s_2 = segment(D, R) [color=gray]
s_3 = segment(A, R) [color=gray]
s_4 = segment(A, P) [color=gray]
v = circumcircle(P, C, E) [color=teal]
w = circumcircle(P, B, F) [color=blue]
Q = intersect(v, w, other(P))
a = line(D, I) [color=purple]
b = line(P, Q) [color=purple]
m = ext_bisector(B, A, C) [color=gray, dash=dashed]

claim DI, PQ, m concurrent
