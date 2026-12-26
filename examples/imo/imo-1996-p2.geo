@version 2
@writeup "## IMO 1996 P2\n\nLet $P$ be a point inside triangle $ABC$ such that\n\n$$\\angle APB-\\angle ACB=\\angle APC-\\angle ABC.$$\n\nLet $D$, $E$ be the incenters of triangles $APB$, $APC$, respectively. Show that $AP$, $BD$, $CE$ meet at a point.\n"
@title "IMO 1996 P2"
# Two incenters in triangles with a common side
# Drag the gray point along the perpendicular bisector of AB.
# The two circumcenters U and V move together so that P stays inside ABC.

B = (-4, 0)
C = (4, 0)
A = (-1.2, 5)
abc = polygon(A, B, C)
b = angle(A, B, C)
c = angle(A, C, B)
t = b * c / (b + c)
M = midpoint(A, B) [hidden]
J = intersect(perp_bisector(A, B), diameter_circle(A, B), same_side(C, line(A, B))) [hidden]
R = homothety(J, M, tan((b - c) / 2 - t / 6)) [hidden]
S = homothety(J, M, tan((b - c) / 2 - t)) [hidden]
g = segment(R, S) [color=gray, dash=dashed]
U = on(g, 3/5) [label="", color=gray]
O = circumcenter(A, B, C) [hidden]
V = intersect(perp_bisector(A, C), reflect(line(A, U), line(A, O))) [hidden]
P = reflect(A, line(U, V)) [label_angle=225, label_dist=12]
pb = segment(P, B) [color=gray]
pc = segment(P, C) [color=gray]
D = incenter(A, P, B)
E = incenter(A, P, C)
d = incircle(A, P, B) [color=blue, opacity=0.5]
e = incircle(A, P, C) [color=purple, opacity=0.5]
ap = line(A, P) [color=teal]
bd = line(B, D) [color=blue]
ce = line(C, E) [color=purple]

claim concurrent(ap, bd, ce)
