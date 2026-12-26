@version 1
@title "An altitude and a midpoint"
A = (-2, 4)
B = (-4, 0)
C = (5, 0)
abc = polygon(A, B, C)
H = foot(A, B, C) [label_angle=270]
M = midpoint(B, C) [label_angle=270]
h = segment(A, H) [color=blue]
r = mark_right(A, H, C)
u = mark_segment(B, M, 2)
v = mark_segment(M, C, 2)
d = dist(A, H) [show, color=blue, digits=2]
a = angle(A, C, B) [show, digits=1]
s = area(abc)
