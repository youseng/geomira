@version 2
@writeup "## IGO 2017 Elementary P2\n\nFind the angles of triangle $ABC$.\n"
@title "IGO 2017 Elementary P2"
# Seven equal segments in a triangle

B = (-4, 0)
C = (4, 0)
r = (sqrt(5) - 1) / 2
D = homothety(C, B, r / (2 + r)) [label=""]
E = midpoint(D, C) [label=""]
F = intersect(circle(B, dist(D, E)), circle(D, E), orient(+)) [label=""]
G = translate(F, D, E) [label=""]
A = intersect(line(B, F), line(C, G))
abc = polygon(A, B, C)
s_1 = segment(F, D)
s_2 = segment(F, G)
s_3 = segment(G, E)
t_1 = mark_segment(B, F)
t_2 = mark_segment(F, D)
t_3 = mark_segment(F, G)
t_4 = mark_segment(A, G)
t_5 = mark_segment(G, E)
t_6 = mark_segment(D, E)
t_7 = mark_segment(E, C)
