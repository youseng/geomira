@version 2
@writeup "## IGO 2023 Intermediate P1\n\nPoints $M$ and $N$ are the midpoints of sides $AB$ and $BC$ of the square $ABCD$. According to the figure, we have drawn a regular hexagon and a regular $12$-gon. The points $P, Q$ and $R$ are the centers of these three polygons. Prove that $PQRS$ is a cyclic quadrilateral.\n"
@title "IGO 2023 Intermediate P1"
# Centres of a square, a hexagon and a dodecagon

A = (-4, 1) [label_angle=135]
B = (2, 1)
C = rotate(A, B, -90)
D = translate(A, B, C)
square = polygon(A, B, C, D)
M = midpoint(A, B)
N = midpoint(B, C) [label_angle=195]
P = midpoint(A, C)

Q = rotate(N, B, -60)
E = rotate(B, Q, 60) [hidden]
H_1 = rotate(N, Q, -60) [hidden]
H_2 = rotate(N, Q, -120) [hidden]
H_3 = rotate(N, Q, -180) [hidden]
hexagon = polygon(B, N, H_1, H_2, H_3, E) [color=teal]

R = circumcenter(M, B, E)
S = rotate(M, R, 30) [label_angle=180]
V_1 = rotate(E, R, -30) [hidden]
V_2 = rotate(E, R, -60) [hidden]
V_3 = rotate(E, R, -90) [hidden]
V_4 = rotate(E, R, -120) [hidden]
V_5 = rotate(E, R, -150) [hidden]
V_6 = rotate(E, R, -180) [hidden]
V_7 = rotate(E, R, -210) [hidden]
V_8 = rotate(E, R, -240) [hidden]
dodecagon = polygon(S, M, B, E, V_1, V_2, V_3, V_4, V_5, V_6, V_7, V_8) [color=blue]
q = polygon(P, Q, R, S) [color=purple, dash=dashed]

claim PQRS cyclic
