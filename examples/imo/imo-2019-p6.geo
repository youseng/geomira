@version 2
@writeup "## IMO 2019 P6\n\nTake an acute triangle $ABC$ with $AB\\ne AC$. Its incircle $\\omega$ has centre $I$ and touches $BC,CA,AB$ at $D,E,F$, respectively.\n\nDraw a perpendicular to $EF$ through $D$. Its other intersection with $\\omega$ is $R$. The line $AR$ cuts $\\omega$ again at $P$. The circles through $P,C,E$ and $P,B,F$ have a second common point $Q$.\n\nShow that the intersection of $DI$ and $PQ$ lies on the perpendicular to $AI$ at $A$.\n"
@title "IMO 2019 P6"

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
R = intersect(perp(D, line(E, F)), ω, other(D)) [label_angle=100]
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
