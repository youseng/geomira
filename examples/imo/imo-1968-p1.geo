@version 2
@writeup "## IMO 1968 P1\n\nProve that there is one and only one triangle whose side lengths are consecutive integers, and one of whose angles is twice as large as another.\n"
@title "IMO 1968 P1"
# Consecutive integer side lengths and a double angle
# In Text set n to an integer at least 2. Compare the three angle differences in Objects.

n = 4
A = (-3, -1.5) [label=""]
B = on(circle(A, n+2), 0) [label=""]
C = intersect(circle(A, n+1), circle(B, n), orient(+)) [label=""]
a = segment(B, C) [label="n", label_angle=35]
b = segment(C, A) [label="n+1", label_angle=130]
c = segment(A, B) [label="n+2", label_angle=270]
m_1 = mark_angle(B, A, C) [label="α", label_dist=30, color=blue]
m_2 = mark_angle(A, C, B) [label="γ", label_dist=22, color=purple]
m_3 = mark_angle(A, B, C) [label="β", label_dist=22, color=teal]
x = angle(A, B, C) - 2*angle(B, A, C)
y = angle(A, C, B) - 2*angle(B, A, C)
z = angle(A, C, B) - 2*angle(A, B, C)
