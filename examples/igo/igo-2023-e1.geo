@version 2
@writeup "## IGO 2023 Elementary P1\n\nAll of the polygons in the figure below are regular. Prove that $ABCD$ is an isosceles trapezoid.\n"
@title "IGO 2023 Elementary P1"
# Two triangles, two hexagons and two squares
# Drag B or C. Show the outline layer to join the four labelled vertices.

@layer outline [visible=false]
@view mosaic [layers=main,-outline]
@view quadrilateral [layers=main,outline]
B = (0.5, 3.4) [label_angle=90, label_dist=14, color=blue]
C = (2.232050807568877, 2.4) [label_angle=90, label_dist=14, color=blue]
G = rotate(C, B, -60) [hidden]
H = rotate(B, G, 60) [hidden]
E = rotate(G, C, 120) [hidden]
F = rotate(C, E, 120) [hidden]
Q = rotate(E, F, 120) [hidden]
K = rotate(F, Q, 120) [hidden]
M = rotate(G, H, -120) [hidden]
R = rotate(H, M, -120) [hidden]
S = rotate(M, R, -120) [hidden]
D = rotate(F, Q, -90) [label_angle=270, label_dist=14, color=blue]
W = translate(F, Q, D) [hidden]
A = rotate(R, M, -90) [label_angle=90, label_dist=14, color=blue]
V = translate(R, M, A) [hidden]
t_1 = polygon(B, C, G) [color=gray, width=1.7]
t_2 = polygon(B, G, H) [color=gray, width=1.7]
h_1 = polygon(G, H, M, R, S, K) [color=gray, width=1.7]
h_2 = polygon(G, C, E, F, Q, K) [color=gray, width=1.7]
s_1 = polygon(M, R, V, A) [color=gray, width=1.7]
s_2 = polygon(F, Q, D, W) [color=gray, width=1.7]
q = polygon(A, B, C, D) [color="#3e56e3", width=2.3, layers=outline]
claim BC ∥ AD
claim AB = CD
