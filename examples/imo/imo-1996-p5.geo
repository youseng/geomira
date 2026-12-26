@version 2
@writeup "## IMO 1996 P5\n\nLet $ABCDEF$ be a convex hexagon such that $AB$ is parallel to $DE$, $BC$ is parallel to $EF$, and $CD$ is parallel to $FA$. Let $R_A$, $R_C$, $R_E$ denote the circumradii of triangles $FAB$, $BCD$, $DEF$, respectively, and let $P$ denote the perimeter of the hexagon. Prove that\n\n$$R_A+R_C+R_E\\geq\\frac{P}{2}.$$\n"
@title "IMO 1996 P5"
# Three circumradii in a hexagon with parallel opposite sides

A = (-4, 0.5)
B = (-2.75, -2) [label_angle=228, label_dist=13]
C = (1.25, -2.25) [label_angle=340, label_dist=11]
D = (4, 1)
E = on(parallel(D, line(B, A)), 17/20)
F = intersect(parallel(E, line(B, C)), parallel(A, line(C, D)))
hexagon = polygon(A, B, C, D, E, F) [width=2]
P = dist(A, B) + dist(B, C) + dist(C, D) + dist(D, E) + dist(E, F) + dist(F, A)
w_A = circumcircle(F, A, B) [color=blue]
w_C = circumcircle(B, C, D) [color=teal]
w_E = circumcircle(D, E, F) [color=purple]
O_A = center(w_A) [label="", color=blue]
O_C = center(w_C) [label="", color=teal]
O_E = center(w_E) [label="", color=purple]
R_A = segment(O_A, A) [color=blue, label="R_A", dash=dashed]
R_C = segment(O_C, C) [color=teal, label="R_C", dash=dashed, label_angle=0, label_dist=7]
R_E = segment(O_E, E) [color=purple, label="R_E", dash=dashed, label_angle=340, label_dist=10]
