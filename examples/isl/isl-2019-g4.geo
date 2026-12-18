@version 2
@writeup "## ISL 2019 G4\n\nLet $P$ be a point inside triangle $ABC$. Let $AP$ meet $BC$ at $A_1$, let $BP$ meet $CA$ at $B_1$, and let $CP$ meet $AB$ at $C_1$. Let $A_2$ be the point such that $A_1$ is the midpoint of $PA_2$, let $B_2$ be the point such that $B_1$ is the midpoint of $PB_2$, and let $C_2$ be the point such that $C_1$ is the midpoint of $PC_2$.\n\nProve that points $A_2$, $B_2$, and $C_2$ cannot all lie strictly inside the circumcircle of triangle $ABC$.\n"
@title "ISL 2019 G4"
# Extending three cevians by reflection

A = (-1, 6)
B = (-4, 0)
C = (4, 0)
abc = polygon(A, B, C)
P = (0.7, 1.9)
A_1 = intersect(line(A, P), line(B, C))
B_1 = intersect(line(B, P), line(C, A))
C_1 = intersect(line(C, P), line(A, B))
A_2 = reflect(P, A_1)
B_2 = reflect(P, B_1)
C_2 = reflect(P, C_1)
s_1 = segment(A, A_2) [color=blue]
s_2 = segment(B, B_2) [color=teal]
s_3 = segment(C, C_2) [color=purple]
w = circumcircle(A, B, C) [color=gray]
