@version 2
@writeup "## Iran TST 2023 P2\n\nGiven a cyclic quadrilateral $ABCD$ with circumcenter $O$. Let $E$ be the intersection of $AD$ and $BC$, and $F$ be the intersection of $AC$ and $BD$. Circle $\\omega$ is tangent to $BD$ and $AC$. $QP$ is a diameter of $\\omega$ such that $F$ is the orthocenter of triangle $QEP$. Prove that $EO$ passes through the center of $\\omega$.\n"
@title "Iran TST 2023 P2"
# Other tangent circle
# Keep ABCD in cyclic order, with finite E and F and distinct diameter endpoints.
# Source: https://www.scribd.com/document/776868664/Iran-IMO-Booklet-2000-24

O = (0, 0)
w = circle(O, 4) [color=gray]
A = on(w, 120)
B = on(w, 230)
C = on(w, 254)
D = on(w, 315) [label_angle=65, label_dist=12]
abcd = polygon(A, B, C, D)
E = intersect(line(A, D), line(B, C))
de = segment(D, E)
ce = segment(C, E)
ac = line(A, C) [color=gray]
bd = line(B, D) [color=gray]
F = intersect(ac, bd)
b = ext_bisector(A, F, B) [hidden]
H = foot(E, b) [hidden]
T = intersect(ac, perp(H, b)) [hidden]
U = intersect(b, perp(T, ac)) [label="", color=teal]
u = circle(U, dist(U, ac)) [color=teal, label="ω"]
g = perpendicular(U, line(E, F)) [hidden]
Q = intersect(u, g, along(+))
P = reflect(Q, U)
qep = polygon(Q, E, P) [color=blue]
eo = line(E, O) [color=purple]
ef = segment(E, F) [color=gray, dash=dashed]

claim U on eo
