@version 2
@writeup "## USA TSTST 2022 P2\n\nLet $ABC$ be a triangle. Let $\\theta$ be a fixed angle for which\n\n$$\n\\theta<\\frac{1}{2} \\min (\\angle A, \\angle B, \\angle C).\n$$\n\nPoints $S_A$ and $T_A$ lie on segment $BC$ such that $\\angle B AS_A=\\angle T_A A C=\\theta$. Let $P_A$ and $Q_A$ be the feet from $B$ and $C$ to $\\overline{AS_A}$ and $\\overline{AT_A}$ respectively. Then $\\ell_A$ is defined as the perpendicular bisector of $\\overline{P_A Q_A}$. Define $\\ell_B$ and $\\ell_C$ analogously by repeating this construction two more times (using the same value of $\\theta$). Prove that $\\ell_A, \\ell_B$, and $\\ell_C$ are concurrent or all parallel.\n"
@title "USA TSTST 2022 P2"
# Equal angles at each vertex and three perpendicular bisectors
# Source: https://web.evanchen.cc/exams/TSTST-2022.pdf

@layer fromB [visible=false]
@layer fromC [visible=false]
A = (-0.5, 4.5)
B = (-4, 0)
C = (4, 0)
abc = polygon(A, B, C)
θ = param(5, 17, 12)
S_A = intersect(rotate(ray(A, B), A, θ), segment(B, C))
T_A = intersect(rotate(ray(A, C), A, -θ), segment(B, C))
P_A = foot(B, A, S_A)
Q_A = foot(C, A, T_A)
M_A = midpoint(P_A, Q_A) [hidden]
s_A = segment(A, P_A) [color=teal]
t_A = segment(A, Q_A) [color=teal]
p_A = segment(B, P_A) [color=gray]
q_A = segment(C, Q_A) [color=gray]
u_A = segment(P_A, Q_A) [color=gray, dash=dashed]
l_A = perp_bisector(P_A, Q_A) [color=purple, label="ℓ_A"]
S_B = intersect(rotate(ray(B, C), B, θ), segment(C, A)) [layers=fromB]
T_B = intersect(rotate(ray(B, A), B, -θ), segment(C, A)) [layers=fromB]
P_B = foot(C, B, S_B) [layers=fromB]
Q_B = foot(A, B, T_B) [layers=fromB]
M_B = midpoint(P_B, Q_B) [hidden]
s_B = segment(B, P_B) [color=teal, layers=fromB]
t_B = segment(B, Q_B) [color=teal, layers=fromB]
p_B = segment(C, P_B) [color=gray, layers=fromB]
q_B = segment(A, Q_B) [color=gray, layers=fromB]
u_B = segment(P_B, Q_B) [color=gray, dash=dashed, layers=fromB]
l_B = perp_bisector(P_B, Q_B) [color=purple, label="ℓ_B", label_angle=0, label_dist=7]
S_C = intersect(rotate(ray(C, A), C, θ), segment(A, B)) [layers=fromC]
T_C = intersect(rotate(ray(C, B), C, -θ), segment(A, B)) [layers=fromC]
P_C = foot(A, C, S_C) [layers=fromC]
Q_C = foot(B, C, T_C) [layers=fromC]
M_C = midpoint(P_C, Q_C) [hidden]
s_C = segment(C, P_C) [color=teal, layers=fromC]
t_C = segment(C, Q_C) [color=teal, layers=fromC]
p_C = segment(A, P_C) [color=gray, layers=fromC]
q_C = segment(B, Q_C) [color=gray, layers=fromC]
u_C = segment(P_C, Q_C) [color=gray, dash=dashed, layers=fromC]
l_C = perp_bisector(P_C, Q_C) [color=purple, label="ℓ_C", label_angle=90, label_dist=14]
i = mark_angle(B, A, S_A) [color=teal]
j = mark_angle(T_A, A, C) [color=teal]
K = intersect(l_B, l_C) [label=""]
