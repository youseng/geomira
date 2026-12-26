@version 2
@writeup "## BMO 2015 P2\n\nLet $ABC$ be a scalene triangle with incentre $I$ and circumcircle ($\\omega$). The lines $AI, BI, CI$ intersect $(\\omega)$ for the second time at the points $D, E, F$, respectively. The lines through $I$ parallel to the sides $BC, AC, AB$ intersect the lines $EF, DF, DE$ at the points $K, L, M$, respectively. Prove that the points $K, L, M$ are collinear.\n"
@title "BMO 2015 P2"
# Three parallels through the incentre

A = (-0.7, 4.1)
B = (-4, 0)
C = (4, 0)
abc = polygon(A, B, C)
I = incenter(A, B, C)
ω = circumcircle(A, B, C) [color=blue, label="ω"]
D = intersect(ω, line(A, I), other(A))
E = intersect(ω, line(B, I), other(B)) [label_angle=110, label_dist=10]
F = intersect(ω, line(C, I), other(C)) [label_angle=160, label_dist=13]
a = segment(A, D) [color=gray]
b = segment(B, E) [color=gray]
c = segment(C, F) [color=gray]
K = intersect(line(E, F), parallel(I, line(B, C)))
L = intersect(line(D, F), parallel(I, line(A, C)))
M = intersect(line(D, E), parallel(I, line(A, B)))
e = segment(E, K) [color=teal]
f = segment(D, L) [color=teal]
g = segment(D, M) [color=teal]
p = segment(I, K) [color=purple]
q = segment(I, L) [color=purple]
r = segment(I, M) [color=purple]

claim KLM collinear
