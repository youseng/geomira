@version 2
@writeup "## IGO 2023 Elementary P1\n\nAll of the polygons in the figure below are regular. Prove that $ABCD$ is an isosceles trapezoid.\n"
@title "IGO 2023 Elementary P1"
# Two triangles, two hexagons and two squares

A = (-1.5, 3) [label_angle=104, label_dist=14, color=blue]
B = (1.5, 3) [label_angle=80, label_dist=14, color=blue]
G = rotate(B, A, -60) [hidden]
H = rotate(A, G, 60) [hidden]
E = rotate(G, B, 120) [hidden]
F = rotate(B, E, 120) [hidden]
Q = rotate(E, F, 120) [hidden]
K = rotate(F, Q, 120) [hidden]
M = rotate(G, H, -120) [hidden]
R = rotate(H, M, -120) [hidden]
S = rotate(M, R, -120) [hidden]
C = rotate(F, Q, -90) [label_angle=330, label_dist=14, color=blue]
W = translate(F, Q, C) [hidden]
D = rotate(R, M, -90) [label_angle=220, label_dist=14, color=blue]
V = translate(R, M, D) [hidden]
t_1 = polygon(A, B, G) [opacity=0.59, width=1.35]
t_2 = polygon(A, G, H) [opacity=0.59, width=1.35]
h_1 = polygon(G, H, M, R, S, K) [opacity=0.59, width=1.35]
h_2 = polygon(G, B, E, F, Q, K) [opacity=0.59, width=1.35]
s_1 = polygon(M, R, V, D) [opacity=0.59, width=1.35]
s_2 = polygon(F, Q, C, W) [opacity=0.59, width=1.35]
q = polygon(A, B, C, D) [color="#3e56e3", width=2.3]
claim AB ∥ CD
claim AD = BC
