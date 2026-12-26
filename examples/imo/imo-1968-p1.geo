@version 2
@writeup "## IMO 1968 P1\n\nProve that there is one and only one triangle whose side lengths are consecutive integers, and one of whose angles is twice as large as another.\n"
@title "IMO 1968 P1"
# Consecutive integer side lengths and a double angle

A = (-3, -1.5) [label=""]
B = on(circle(A, 6), 0) [label=""]
C = intersect(circle(A, 5), circle(B, 4), orient(+)) [label=""]
a = segment(B, C) [label="n", label_angle=35]
b = segment(C, A) [label="n+1", label_angle=130]
c = segment(A, B) [label="n+2", label_angle=270]
m_1 = mark_angle(B, A, C) [label="α", label_dist=30, color=blue]
m_2 = mark_angle(A, C, B, 2) [label="2α", label_dist=22, color=blue]
