@version 2
@writeup "## ISL 2023 G5\n\nLet $ABC$ be an acute-angled triangle with circumcircle $\\omega$ and circumcentre $O$. Points $D\\ne B$ and $E\\ne C$ lie on $\\omega$ such that $BD\\perp AC$ and $CE\\perp AB$. Let $CO$ meet $AB$ at $X$, and $BO$ meet $AC$ at $Y$.\n\nProve that the circumcircles of triangles $BXD$ and $CYE$ have an intersection on line $AO$.\n"
@title "ISL 2023 G5"
# Both common points
# For two distinct intersections, compare d_S and d_T in Objects. At least one distance to AO must vanish. Keep ABC acute.

A = (-1.6, 6)
B = (-4, 0)
C = (4, 0)
abc = polygon(A, B, C)
ω = circumcircle(A, B, C) [color=gray, label="ω"]
O = center(ω)
D = intersect(perp(B, line(A, C)), ω, other(B))
E = intersect(perp(C, line(A, B)), ω, other(C))
X = intersect(line(C, O), line(A, B)) [label_angle=225, label_dist=10]
Y = intersect(line(B, O), line(A, C))
s_1 = segment(B, D) [color=blue]
s_2 = segment(C, X) [color=blue]
s_3 = segment(C, E) [color=teal]
s_4 = segment(B, Y) [color=teal]
u = circumcircle(B, X, D) [color=blue]
v = circumcircle(C, Y, E) [color=teal]
m = line(A, O) [color=purple]

S = intersect(u, v, orient(+)) [color=orange]
T = intersect(u, v, orient(-)) [color=purple]

d_S = dist(S, m)
d_T = dist(T, m)
