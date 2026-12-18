@version 2
@writeup "## ISL 2024 G1\n\nLet $ABCD$ be a cyclic quadrilateral such that $AC<BD<AD$ and $\\angle DBA<90^\\circ$. Point $E$ lies on the line through $D$ parallel to $AB$ such that $E$ and $C$ lie on opposite sides of line $AD$, and $AC=DE$. Point $F$ lies on the line through $A$ parallel to $CD$ such that $F$ and $C$ lie on opposite sides of line $AD$, and $BD=AF$.\n\nProve that the perpendicular bisectors of segments $BC$ and $EF$ intersect on the circumcircle of $ABCD$.\n"
@title "ISL 2024 G1"
# Two lengths copied across a cyclic quadrilateral

O = (0, 0) [hidden]
w = circle(O, 5) [color=gray]
A = on(w, 170)
B = on(w, 235)
C = on(w, 286)
D = on(w, 366)
q = polygon(A, B, C, D)
E = intersect(parallel(D, line(A, B)), circle(D, dist(A, C)), opposite_side(C, line(A, D)))
F = intersect(parallel(A, line(C, D)), circle(A, dist(B, D)), opposite_side(C, line(A, D)))
s_1 = segment(D, E) [color=teal]
s_2 = segment(A, C) [color=teal]
s_3 = segment(A, F) [color=blue]
s_4 = segment(B, D) [color=blue]
s_5 = segment(E, F) [color=gray]
u = perp_bisector(B, C) [color=purple]
v = perp_bisector(E, F) [color=purple]

claim on(intersect(u, v), w)
