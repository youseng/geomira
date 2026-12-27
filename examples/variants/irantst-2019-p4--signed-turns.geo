@version 2
@writeup "## Iran TST 2019 P4\n\nConsider triangle $ABC$ with orthocenter $H$. Let points $M$ and $N$ be the midpoints of segments $BC$ and $AH$. Point $D$ lies on line $MH$ so that $AD\\parallel BC$ and point $K$ lies on line $AH$ so that $DNMK$ is cyclic. Points $E$ and $F$ lie on lines $AC$ and $AB$ such that $\\angle EHM=\\angle C$ and $\\angle FHM=\\angle B$. Prove that points $D,E,F$ and $K$ lie on a circle.\n"
@title "Iran TST 2019 P4"
# Compare the two turns
# Compare the four ordinary-angle errors and inspect cyclicity only for the chosen pair of rays.
# Source: https://www.scribd.com/document/776868664/Iran-IMO-Booklet-2000-24

B = (-4, 0)
C = (4, 0)
A = (-1.5, 7)
abc = polygon(A, B, C)

H = orthocenter(A, B, C) [label_angle=180, label_dist=10]
M = midpoint(B, C)
N = midpoint(A, H)
D = intersect(line(M, H), parallel(A, line(B, C)))
ad = segment(A, D)
dm = segment(D, M) [color=gray]
u = circumcircle(D, N, M) [color=teal]
K = intersect(line(A, H), u, other(N))
ak = segment(A, K) [color=gray]
U = rotate(M, H, dangle(A, C, B)) [hidden]
V = rotate(M, H, -dangle(C, B, A)) [hidden]
E = intersect(line(A, C), line(H, U))
F = intersect(line(A, B), line(H, V))
bf = segment(B, F)
he = segment(H, E) [color=blue]
hf = segment(H, F) [color=blue]
v = circumcircle(D, E, F) [color=purple]

claim K on v
@layer alternatives [visible=false]
U_2 = rotate(M, H, -dangle(A, C, B)) [hidden]
V_2 = rotate(M, H, dangle(C, B, A)) [hidden]
E_2 = intersect(line(A, C), line(H, U_2)) [label="E′", color=orange, layers=alternatives]
F_2 = intersect(line(A, B), line(H, V_2)) [label="F′", color=orange, layers=alternatives]
he_2 = segment(H, E_2) [color=orange, dash=dashed, layers=alternatives]
hf_2 = segment(H, F_2) [color=orange, dash=dashed, layers=alternatives]
g_1 = angle(E, H, M) - angle(B, C, A)
g_2 = angle(E_2, H, M) - angle(B, C, A)
h_1 = angle(F, H, M) - angle(C, B, A)
h_2 = angle(F_2, H, M) - angle(C, B, A)
w_1 = circumcircle(D, F, K) [hidden]
w_2 = circumcircle(D, F_2, K) [hidden]
r_11 = power(E, w_1)
r_21 = power(E_2, w_1)
r_12 = power(E, w_2)
r_22 = power(E_2, w_2)
