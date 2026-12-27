@version 2
@writeup "## EGMO 2017 P6\n\nLet $ABC$ be an acute-angled triangle in which no two sides have the same length. The reflections of the centroid $G$ and the circumcentre $O$ of $ABC$ in its sides $BC, CA, AB$ are denoted by $G_{1}, G_{2}, G_{3}$, and $O_{1}, O_{2}, O_{3}$, respectively. Show that the circumcircles of the triangles $G_{1}G_{2}C, G_{1}G_{3}B, G_{2}G_{3}A, O_{1}O_{2}C, O_{1}O_{3}B, O_{2}O_{3}A$ and $ABC$ have a common point.\n\nThe centroid of a triangle is the intersection point of the three medians. A median is a line connecting a vertex of the triangle to the midpoint of the opposite side.\n"
@title "EGMO 2017 P6"
# Seven circles from two triples of reflections

A = (-0.8, 11.3)
B = (-4, 0)
C = (4, 0)
abc = polygon(A, B, C)
J = midpoint(B, C) [hidden]
G = centroid(A, B, C) [color=blue, label_angle=165]
O = circumcenter(A, B, C) [color=teal]
ω = circle(O, A) [color=purple]
s_a = line(B, C) [hidden]
s_b = line(C, A) [hidden]
s_c = line(A, B) [hidden]
G_1 = reflect(G, s_a) [color=blue]
G_2 = reflect(G, s_b) [color=blue]
G_3 = reflect(G, s_c) [color=blue, label_angle=200, label_dist=24]
O_1 = reflect(O, s_a) [color=teal]
O_2 = reflect(O, s_b) [color=teal]
O_3 = reflect(O, s_c) [color=teal]
g_1 = circumcircle(G_1, G_2, C) [color=blue]
g_2 = circumcircle(G_2, G_3, A) [color=blue]
g_3 = circumcircle(G_3, G_1, B) [color=blue]
o_1 = circumcircle(O_1, O_2, C) [color=teal]
o_2 = circumcircle(O_2, O_3, A) [color=teal]
o_3 = circumcircle(O_3, O_1, B) [color=teal]
