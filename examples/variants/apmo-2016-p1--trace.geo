@version 2
@writeup "## APMO 2016 P1\n\nWe say that a triangle $ABC$ is great if the following holds: for any point $D$ on the side $BC$, if $P$ and $Q$ are the feet of the perpendiculars from $D$ to the lines $AB$ and $AC$, respectively, then the reflection of $D$ in the line $PQ$ lies on the circumcircle of the triangle $ABC$.\n\nProve that triangle $ABC$ is great if and only if $\\angle A=90^{\\circ}$ and $AB=AC$.\n"
@title "APMO 2016 P1"
# Trace for a scalene triangle
# Slide D along BC and compare the trace of the reflection with the circumcircle. Try A at (0, 4) on the original base.

A = (1, 5)
B = (-4, 0)
C = (4, 0) [label_angle=0]
abc = polygon(A, B, C)
D = on(segment(B, C), 7/10)
P = foot(D, A, B)
Q = foot(D, A, C)
s_1 = segment(D, P) [color=teal]
s_2 = segment(D, Q) [color=teal]
b = line(P, Q) [color=gray]
X = reflect(D, b) [color=purple]
s_3 = segment(D, X) [color=purple, dash=dashed]
ω = circumcircle(A, B, C) [color=blue]
locus = trace(X, D) [color=teal]
