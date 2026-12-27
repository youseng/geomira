@version 2
@writeup "## RMM 2021 P1\n\nLet $T_{1}, T_{2}, T_{3}, T_{4}$ be pairwise distinct collinear points such that $T_{2}$ lies between $T_{1}$ and $T_{3}$, and $T_{3}$ lies between $T_{2}$ and $T_{4}$. Let $\\omega_{1}$ be a circle through $T_{1}$ and $T_{4}$; let $\\omega_{2}$ be the circle through $T_{2}$ and internally tangent to $\\omega_{1}$ at $T_{1}$; let $\\omega_{3}$ be the circle through $T_{3}$ and externally tangent to $\\omega_{2}$ at $T_{2}$; and let $\\omega_{4}$ be the circle through $T_{4}$ and externally tangent to $\\omega_{3}$ at $T_{3}$. A line crosses $\\omega_{1}$ at $P$ and $W, \\omega_{2}$ at $Q$ and $R, \\omega_{3}$ at $S$ and $T$, and $\\omega_{4}$ at $U$ and $V$, the order of these points along the line being $P, Q, R, S, T, U, V, W$. Prove that $PQ+TU=RS+VW$.\n"
@title "RMM 2021 P1"
# A transversal of a chain of four tangent circles
# Show controls in Layers to move the transversal and the first circle center. Retain the order of all eight intersections.

@layer controls [visible=false]
T_1 = (-5, 0)
T_4 = (5, 0)
s = segment(T_1, T_4) [color=gray]
T_2 = on(s, 3/10)
T_3 = on(s, 77/100)
U_1 = on(perp_bisector(T_1, T_4), -4/25) [label="", color=gray, layers=controls]
ω_1 = circle(U_1, T_1) [color=blue, label="ω_1"]
U_2 = intersect(line(T_1, U_1), perp_bisector(T_1, T_2)) [hidden]
ω_2 = circle(U_2, T_2) [color=teal, label="ω_2", label_angle=180, label_dist=7]
U_3 = intersect(line(T_2, U_2), perp_bisector(T_2, T_3)) [hidden]
ω_3 = circle(U_3, T_3) [color=purple, label="ω_3", label_angle=180, label_dist=7]
U_4 = intersect(line(T_3, U_3), perp_bisector(T_3, T_4)) [hidden]
ω_4 = circle(U_4, T_4) [color=teal, label="ω_4"]
L = (-5, -2) [label="", color=gray, layers=controls]
K = (5, -1.4) [label="", color=gray, layers=controls]
l = line(L, K)
P = intersect(l, ω_1, along(-))
Q = intersect(l, ω_2, along(-))
R = intersect(l, ω_2, other(Q))
S = intersect(l, ω_3, along(-))
T = intersect(l, ω_3, other(S))
U = intersect(l, ω_4, along(-))
V = intersect(l, ω_4, other(U))
W = intersect(l, ω_1, other(P))
s_1 = segment(P, Q) [color=orange, width=3]
s_2 = segment(R, S) [color=blue, width=3]
s_3 = segment(T, U) [color=orange, width=3]
s_4 = segment(V, W) [color=blue, width=3]
