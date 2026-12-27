@version 2
@writeup "## ISL 2014 G6\n\nLet $ABC$ be a fixed acute-angled triangle. Consider some points $E$ and $F$ lying on the sides $AC$ and $AB$, respectively, and let $M$ be the midpoint of $EF$. Let the perpendicular bisector of $EF$ intersect the line $BC$ at $K$, and let the perpendicular bisector of $MK$ intersect the lines $AC$ and $AB$ at $S$ and $T$, respectively. We call the pair $(E,F)$ interesting, if the quadrilateral $KSAT$ is cyclic. Suppose that the pairs $(E_1,F_1)$ and $(E_2,F_2)$ are interesting.\n\nProve that $\\frac{E_1E_2}{AB}=\\frac{F_1F_2}{AC}$.\n"
@title "ISL 2014 G6"
# Rotated points
# Adjust the two distinct E points. Check that both resulting F points stay on their side.

A = (-1.5, 8)
B = (-4, 0)
C = (4, 0)
abc = polygon(A, B, C)
b = line(A, B) [color=gray, dash=dashed]
c = line(A, C) [color=gray, dash=dashed]
m = line(B, C) [color=gray, dash=dashed]
# Keep ABC acute. For each E the circle condition gives base angles A in EFK.
# Rotate E about a moving centre on BC. Its images sweep the line through
# the rotations about B and C. Cut that line by segment AB for F.
θ = 180 - 2*dangle(B, A, C)
E_1 = on(segment(A, C), 9/20)
F_1 = intersect(segment(A, B), line(rotate(E_1, B, θ), rotate(E_1, C, θ)))
M_1 = midpoint(E_1, F_1) [label_angle=75, label_dist=9]
K_1 = intersect(perp_bisector(E_1, F_1), m)
u_1 = perp_bisector(M_1, K_1) [color=blue, dash=dashed]
S_1 = intersect(u_1, c)
T_1 = intersect(u_1, b)
w_1 = circumcircle(S_1, A, T_1) [color=blue]
s_1 = segment(E_1, F_1) [color=blue]
s_2 = segment(M_1, K_1) [color=blue]
E_2 = on(segment(A, C), 3/4)
F_2 = intersect(segment(A, B), line(rotate(E_2, B, θ), rotate(E_2, C, θ)))
M_2 = midpoint(E_2, F_2) [label_angle=0, label_dist=9]
K_2 = intersect(perp_bisector(E_2, F_2), m)
u_2 = perp_bisector(M_2, K_2) [color=teal, dash=dashed]
S_2 = intersect(u_2, c)
T_2 = intersect(u_2, b) [label_angle=120, label_dist=9]
w_2 = circumcircle(S_2, A, T_2) [color=teal]
s_3 = segment(E_2, F_2) [color=teal]
s_4 = segment(M_2, K_2) [color=teal]

claim K_1 on w_1
claim K_2 on w_2
claim E_1E_2/AB = F_1F_2/AC
