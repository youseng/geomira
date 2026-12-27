@version 2
@writeup "## ISL 2020 G8\n\nLet $\\Gamma$ and $I$ be the circumcircle and the incenter of an acute-angled triangle $ABC$. Two circles $\\omega_B$ and $\\omega_C$ passing through $B$ and $C$, respectively, are tangent at $I$. Let $\\omega_B$ meet the shorter arc $AB$ of $\\Gamma$ and segment $AB$ again at $P$ and $M$, respectively. Similarly, let $\\omega_C$ meet the shorter arc $AC$ of $\\Gamma$ and segment $AC$ again at $Q$ and $N$, respectively. The rays $PM$ and $QN$ meet at $X$, and the tangents to $\\omega_B$ and $\\omega_C$ at $B$ and $C$, respectively, meet at $Y$.\n\nProve that the points $A$, $X$, and $Y$ are collinear.\n"
@title "ISL 2020 G8"
# All center lines
# Rotate the common center line through I. Keep the shorter-arc cuts, M and N inside the sides and both rays forward. Some directions have no solution.

A = (-1, 6)
B = (-4, 0)
C = (4, 0)
abc = polygon(A, B, C)
Γ = circumcircle(A, B, C) [color=gray, label="Γ"]
I = incenter(A, B, C)
θ = param(-90, 90, 8)
m = rotate(parallel(I, line(B, C)), I, θ) [hidden]
U = intersect(m, perp_bisector(B, I)) [hidden]
V = intersect(m, perp_bisector(C, I)) [hidden]
ω_B = circle(U, B) [color=blue]
ω_C = circle(V, C) [color=teal]
P = intersect(ω_B, Γ, on_arc(A, B, not C), other(B))
M = intersect(ω_B, segment(A, B), other(B))
Q = intersect(ω_C, Γ, on_arc(A, C, not B), other(C))
N = intersect(ω_C, segment(A, C), other(C))
X = intersect(ray(P, M), ray(Q, N))
Y = intersect(tangent(B, ω_B), tangent(C, ω_C))
s_1 = segment(P, X) [color=blue]
s_2 = segment(B, Y) [color=blue]
s_3 = segment(Q, X) [color=teal]
s_4 = segment(C, Y) [color=teal]

claim A, X, Y collinear
