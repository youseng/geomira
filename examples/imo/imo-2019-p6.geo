@version 2
@writeup "## IMO 2019 P6\n\nLet $I$ be the incentre of acute triangle $ABC$ with $AB \\ne AC$. The incircle $\\omega$ of $ABC$ is tangent to sides $BC$, $CA$, and $AB$ at $D$, $E$, and $F$, respectively. The line through $D$ perpendicular to $EF$ meets $\\omega$ again at $R$. Line $AR$ meets $\\omega$ again at $P$. The circumcircles of triangles $PCE$ and $PBF$ meet again at $Q$.\n\nProve that lines $DI$ and $PQ$ meet on the line through $A$ perpendicular to $AI$.\n"
@title "IMO 2019 P6"
# The incentre and a perpendicular

A = (11/5, 9/2)
B = (-4, 0)
C = (4, 0)
abc = polygon(A, B, C)
I = incenter(A, B, C)
ω = incircle(A, B, C) [color=blue, label="ω", label_angle=40, label_dist=11]
D = foot(I, B, C)
E = foot(I, C, A)
F = foot(I, A, B)
ef = segment(E, F) [color=gray]
R = intersect(perp(D, line(E, F)), ω, other(D)) [label_angle=120, label_dist=10]
P = intersect(line(A, R), ω, other(R))
dr = segment(D, R) [color=gray]
ap = segment(A, P) [color=gray]
u = circumcircle(P, C, E) [color=teal]
v = circumcircle(P, B, F) [color=teal]
Q = intersect(u, v, other(P))
i = line(D, I) [color=purple]
p = line(P, Q) [color=purple]
h = perp(A, line(A, I)) [color=purple]

claim DI, PQ, h concurrent
