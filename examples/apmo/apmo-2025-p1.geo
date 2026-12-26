@version 2
@writeup "## APMO 2025 P1\n\nLet $ABC$ be an acute triangle inscribed in a circle $\\Gamma$. Let $A_{1}$ be the orthogonal projection of $A$ onto $BC$ so that $AA_{1}$ is an altitude. Let $B_{1}$ and $C_{1}$ be the orthogonal projections of $A_{1}$ onto $AB$ and $AC$, respectively. Point $P$ is such that quadrilateral $AB_{1}PC_{1}$ is convex and has the same area as triangle $ABC$. Is it possible that $P$ strictly lies in the interior of circle $\\Gamma$? Justify your answer.\n"
@title "APMO 2025 P1"
# Orthogonal projections and an equal-area quadrilateral

A = (-1, 5)
B = (-4, 0)
C = (4, 0)
abc = polygon(A, B, C)
Γ = circumcircle(A, B, C) [color=blue, label="Γ"]
A_1 = foot(A, B, C)
B_1 = foot(A_1, A, B)
C_1 = foot(A_1, A, C)
s_1 = segment(A, A_1) [color=gray]
s_2 = segment(A_1, B_1) [color=teal]
s_3 = segment(A_1, C_1) [color=teal]
H = foot(A, B_1, C_1) [hidden]
T = homothety(H, A, dist(B, C)*dist(A, A_1)/(dist(B_1, C_1)*dist(A, H))) [hidden]
m = parallel(T, line(B_1, C_1)) [hidden]
P = on(m, 1/5)
q = polygon(A, B_1, P, C_1) [color=purple]
# Slide P to vary the quadrilateral while preserving its area.
