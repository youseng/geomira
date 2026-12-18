@version 2
@writeup "## ISL 2018 G4\n\nA point $T$ is chosen inside a triangle $ABC$. Let $A_1$, $B_1$, and $C_1$ be the reflections of $T$ in $BC$, $CA$, and $AB$, respectively. Let $\\Omega$ be the circumcircle of the triangle $A_1B_1C_1$. The lines $A_1T$, $B_1T$, and $C_1T$ meet $\\Omega$ again at $A_2$, $B_2$, and $C_2$, respectively.\n\nProve that the lines $AA_2$, $BB_2$, and $CC_2$ are concurrent on $\\Omega$.\n"
@title "ISL 2018 G4"
# An interior point and its three reflections

A = (-1, 6)
B = (-4, 0)
C = (4, 0)
abc = polygon(A, B, C)
T = (1, 1.6)
A_1 = reflect(T, line(B, C))
B_1 = reflect(T, line(C, A))
C_1 = reflect(T, line(A, B))
Ω = circumcircle(A_1, B_1, C_1) [color=gray, label="Ω"]
A_2 = intersect(line(A_1, T), Ω, other(A_1))
B_2 = intersect(line(B_1, T), Ω, other(B_1))
C_2 = intersect(line(C_1, T), Ω, other(C_1))
s_1 = segment(A_1, A_2) [color=gray, dash=dashed]
s_2 = segment(B_1, B_2) [color=gray, dash=dashed]
s_3 = segment(C_1, C_2) [color=gray, dash=dashed]
a = line(A, A_2) [color=blue]
b = line(B, B_2) [color=teal]
c = line(C, C_2) [color=purple]

claim AA_2, BB_2, CC_2 concurrent
claim on(intersect(a, b), Ω)
