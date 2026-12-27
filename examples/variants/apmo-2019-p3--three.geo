@version 2
@writeup "## APMO 2019 P3\n\nLet $ABC$ be a scalene triangle with circumcircle $\\Gamma$. Let $M$ be the midpoint of $BC$. A variable point $P$ is selected in the line segment $AM$. The circumcircles of triangles $BPM$ and $CPM$ intersect $\\Gamma$ again at points $D$ and $E$, respectively. The lines $DP$ and $EP$ intersect (a second time) the circumcircles to triangles $CPM$ and $BPM$ at $X$ and $Y$, respectively. Prove that as $P$ varies, the circumcircle of $\\triangle AXY$ passes through a fixed point $T$ distinct from $A$.\n"
@title "APMO 2019 P3"
# Three median points
# Keep the two gray points distinct and their circles different. Move P independently of those two points to check the proposed fixed point.

A = (-1, 6)
B = (-4, 0) [label_angle=255, label_dist=11]
C = (4, 0)
abc = polygon(A, B, C)
Γ = circumcircle(A, B, C) [color=blue, label="Γ", label_angle=270, label_dist=9]
M = midpoint(B, C)
s_1 = segment(A, M) [color=gray]
P = on(segment(A, M), 3/10) [label_angle=0, label_dist=10]
u = circumcircle(B, P, M) [color=teal]
v = circumcircle(C, P, M) [color=teal]
D = intersect(u, Γ, other(B))
E = intersect(v, Γ, other(C))
g = line(D, P) [color=gray]
h = line(E, P) [color=gray]
X = intersect(g, v, other(P))
Y = intersect(h, u, other(P))
w = circumcircle(A, X, Y) [color=purple]
P_1 = on(segment(A, M), 1/4) [label="", color=gray]
u_1 = circumcircle(B, P_1, M) [hidden]
v_1 = circumcircle(C, P_1, M) [hidden]
D_1 = intersect(u_1, Γ, other(B)) [hidden]
E_1 = intersect(v_1, Γ, other(C)) [hidden]
X_1 = intersect(line(D_1, P_1), v_1, other(P_1)) [hidden]
Y_1 = intersect(line(E_1, P_1), u_1, other(P_1)) [hidden]
w_1 = circumcircle(A, X_1, Y_1) [color=gray, dash=dashed]
P_2 = on(segment(A, M), 3/5) [label="", color=gray]
u_2 = circumcircle(B, P_2, M) [hidden]
v_2 = circumcircle(C, P_2, M) [hidden]
D_2 = intersect(u_2, Γ, other(B)) [hidden]
E_2 = intersect(v_2, Γ, other(C)) [hidden]
X_2 = intersect(line(D_2, P_2), v_2, other(P_2)) [hidden]
Y_2 = intersect(line(E_2, P_2), u_2, other(P_2)) [hidden]
w_2 = circumcircle(A, X_2, Y_2) [color=gray, dash=dashed]
T = intersect(w_1, w_2, other(A))

claim on(T, w)
