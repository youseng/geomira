@version 2
@writeup "## USA TSTST 2016 P6\n\nLet $ABC$ be a triangle with incenter $I$, and whose incircle is tangent to $\\overline{BC}, \\overline{CA}$, $\\overline{AB}$ at $D, E, F$, respectively. Let $K$ be the foot of the altitude from $D$ to $\\overline{EF}$. Suppose that the circumcircle of $\\triangle AIB$ meets the incircle at two distinct points $C_1$ and $C_2$, while the circumcircle of $\\triangle AIC$ meets the incircle at two distinct points $B_1$ and $B_2$. Prove that the radical axis of the circumcircles of $\\triangle BB_1B_2$ and $\\triangle CC_1C_2$ passes through the midpoint $M$ of $\\overline{DK}$.\n"
@title "USA TSTST 2016 P6"
# Two pairs of intersections on an incircle
# Source: https://web.evanchen.cc/exams/TSTST-2016.pdf

A = (-3.5, 6)
B = (-4, 0) [label_angle=205, label_dist=16]
C = (4, 0)
abc = polygon(A, B, C)
I = incenter(A, B, C)
D = foot(I, B, C)
E = foot(I, C, A)
F = foot(I, A, B) [label_angle=150, label_dist=22]
w = circle(I, D)
ef = segment(E, F)
K = foot(D, E, F) [label_angle=280, label_dist=5]
dk = segment(D, K)
u = circumcircle(A, I, B) [color=gray, dash=dashed]
v = circumcircle(A, I, C) [color=gray, dash=dashed]
C_1 = intersect(u, w, near(A)) [label_angle=65, label_dist=25]
C_2 = intersect(u, w, other(C_1)) [label_angle=263, label_dist=7]
B_1 = intersect(v, w, near(A))
B_2 = intersect(v, w, other(B_1))
r = circumcircle(B, B_1, B_2) [color=blue]
s = circumcircle(C, C_1, C_2) [color=teal]
m = radical_axis(r, s) [color=purple]
M = midpoint(D, K) [label_angle=340, label_dist=9]

claim M on m
