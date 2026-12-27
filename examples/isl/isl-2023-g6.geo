@version 2
@writeup "## ISL 2023 G6\n\nLet $ABC$ be an acute-angled triangle with circumcircle $\\omega$. A circle $\\Gamma$ is internally tangent to $\\omega$ at $A$ and also tangent to $BC$ at $D$. Let $AB$ and $AC$ intersect $\\Gamma$ at $P$ and $Q$ respectively. Let $M$ and $N$ be points on line $BC$ such that $B$ is the midpoint of $DM$ and $C$ is the midpoint of $DN$. Lines $MP$ and $NQ$ meet at $K$ and intersect $\\Gamma$ again at $I$ and $J$ respectively. The ray $KA$ meets the circumcircle of triangle $IJK$ at $X\\ne K$.\n\nProve that $\\angle BXP=\\angle CXQ$.\n"
@title "ISL 2023 G6"
# An inscribed circle touching the base

A = (2, 7)
B = (-4, 0)
C = (4, 0)
abc = polygon(A, B, C)
ω = circumcircle(A, B, C) [color=blue, label="ω"]
O = center(ω) [hidden]
T = arc_midpoint(ω, B, C) [hidden]
D = intersect(line(A, T), line(B, C))
L = intersect(perp_bisector(A, D), perp(D, line(B, C))) [hidden]
Γ = circle(L, D) [color=teal, label="Γ", label_angle=90, label_dist=9]
P = intersect(line(A, B), Γ, other(A))
Q = intersect(line(A, C), Γ, other(A))
M = reflect(D, B)
N = reflect(D, C)
a_0 = line(M, P) [hidden]
b_0 = line(N, Q) [hidden]
K = intersect(a_0, b_0)
I = intersect(a_0, Γ, other(P))
J = intersect(b_0, Γ, other(Q))
s_1 = segment(M, N) [color=gray]
s_2 = segment(M, K) [color=gray]
s_3 = segment(N, K) [color=gray]
v = circumcircle(I, J, K) [color=purple]
X = intersect(ray(K, A), v, other(K))
s_4 = segment(K, X) [color=purple]
s_5 = segment(X, B) [color=gray, dash=dashed]
s_6 = segment(X, P) [color=gray, dash=dashed]
s_7 = segment(X, C) [color=gray, dash=dashed]
s_8 = segment(X, Q) [color=gray, dash=dashed]

claim ∠BXP = ∠CXQ
