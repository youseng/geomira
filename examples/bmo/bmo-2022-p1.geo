@version 2
@writeup "## BMO 2022 P1\n\nLet $ABC$ be an acute triangle such that $CA \\neq CB$ with circumcircle $\\omega$ and circumcentre $O$. Let $t_{A}$ and $t_{B}$ be the tangents to $\\omega$ at $A$ and $B$ respectively, which meet at $X$. Let $Y$ be the foot of the perpendicular from $O$ onto the line segment $CX$. The line through $C$ parallel to line $AB$ meets $t_{A}$ at $Z$. Prove that the line $YZ$ passes through the midpoint of the line segment $AC$.\n"
@title "BMO 2022 P1"
# Two tangents and the foot on CX

A = (-4, 0)
B = (4, 0)
C = (-2.9, 7.2)
abc = polygon(A, B, C)
ω = circumcircle(A, B, C) [color=blue, label="ω"]
O = circumcenter(A, B, C)
t_A = perp(A, line(O, A)) [color=gray, label="t_A", label_angle=180, label_dist=7]
t_B = perp(B, line(O, B)) [color=gray, label="t_B", label_angle=0, label_dist=11]
X = intersect(t_A, t_B)
x = segment(C, X)
Y = foot(O, C, X)
h = segment(O, Y) [color=teal]
Z = intersect(parallel(C, line(A, B)), t_A)
g = segment(C, Z) [color=teal]
M = midpoint(A, C) [label=""]
l = line(Y, Z) [color=purple]

claim YZM collinear
