@version 2
@writeup "## ISL 2014 G6\n\nLet $ABC$ be a fixed acute-angled triangle. Consider some points $E$ and $F$ lying on the sides $AC$ and $AB$, respectively, and let $M$ be the midpoint of $EF$. Let the perpendicular bisector of $EF$ intersect the line $BC$ at $K$, and let the perpendicular bisector of $MK$ intersect the lines $AC$ and $AB$ at $S$ and $T$, respectively. We call the pair $(E,F)$ interesting, if the quadrilateral $KSAT$ is cyclic. Suppose that the pairs $(E_1,F_1)$ and $(E_2,F_2)$ are interesting.\n\nProve that $\\frac{E_1E_2}{AB}=\\frac{F_1F_2}{AC}$.\n"
@title "ISL 2014 G6"
# Two interesting pairs on the sides of a triangle

A = (-1.5, 8)
B = (-4, 0)
C = (4, 0)
abc = polygon(A, B, C)
b = line(A, B) [color=gray, dash=dashed]
c = line(A, C) [color=gray, dash=dashed]
m = line(B, C) [color=gray, dash=dashed]
# Both F points start at exact positions. Recheck the conditions after dragging.
E_1 = on(segment(A, C), 9/20)
# After a new snap, rounding can make the exact claim read False.
# Move F_1 such that dist(F_1, line(A, B)) = 0 and K_1 on w_1
F_1 = (-8019/2248, 1946/1405)
M_1 = midpoint(E_1, F_1) [label_angle=75, label_dist=9]
K_1 = intersect(perp_bisector(E_1, F_1), m)
u_1 = perp_bisector(M_1, K_1) [color=blue, dash=dashed]
S_1 = intersect(u_1, c)
T_1 = intersect(u_1, b)
w_1 = circumcircle(S_1, A, T_1) [color=blue]
s_1 = segment(E_1, F_1) [color=blue]
s_2 = segment(M_1, K_1) [color=blue]
E_2 = on(segment(A, C), 3/4)
# After a new snap, rounding can make the exact claim read False.
# Move F_2 such that dist(F_2, line(A, B)) = 0 and K_2 on w_2
F_2 = (-5757/2248, 1294/281)
M_2 = midpoint(E_2, F_2) [label_angle=0, label_dist=9]
K_2 = intersect(perp_bisector(E_2, F_2), m)
u_2 = perp_bisector(M_2, K_2) [color=teal, dash=dashed]
S_2 = intersect(u_2, c)
T_2 = intersect(u_2, b) [label_angle=120, label_dist=9]
w_2 = circumcircle(S_2, A, T_2) [color=teal]
s_3 = segment(E_2, F_2) [color=teal]
s_4 = segment(M_2, K_2) [color=teal]

claim E_1E_2/AB = F_1F_2/AC
