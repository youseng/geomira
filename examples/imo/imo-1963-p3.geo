@version 2
@writeup "## IMO 1963 P3\n\nIn an $n$-gon all of whose interior angles are equal, the lengths of consecutive sides satisfy the relation $a_1\\ge a_2\\ge\\cdots\\ge a_n$. Prove that $a_1=a_2=\\cdots=a_n$.\n"
@title "IMO 1963 P3"
# Consecutive side lengths of an equiangular polygon
# This representative has six sides. Choose ratios in (0, 1] for consecutive sides.
# The chain is a polygon only if G returns to A. Check closure before comparing lengths.

A = (-2, 3.5) [label=""]
B = (2, 3.5) [label=""]
r_2 = param(0, 1, 1)
r_3 = param(0, 1, 1)
r_4 = param(0, 1, 1)
r_5 = param(0, 1, 1)
r_6 = param(0, 1, 1)
C = rotate(divide(B, A, r_2), B, 120) [label=""]
D = rotate(divide(C, B, r_3), C, 120) [label=""]
E = rotate(divide(D, C, r_4), D, 120) [label=""]
F = rotate(divide(E, D, r_5), E, 120) [label=""]
G = rotate(divide(F, E, r_6), F, 120) [hidden]
a_1 = segment(A, B) [label="a_1", label_dist=15, label_angle=90]
a_2 = segment(B, C) [label="a_2", label_dist=15, label_angle=30]
a_3 = segment(C, D) [label="a_3", label_dist=15, label_angle=330]
a_4 = segment(D, E) [label="a_4", label_dist=15, label_angle=270]
a_5 = segment(E, F) [label="a_5", label_dist=15, label_angle=210]
a_6 = segment(F, G) [label="a_6", label_dist=15, label_angle=150]
m_1 = mark_angle(F, G, translate(G, A, B)) [color=teal]
m_2 = mark_angle(A, B, C) [color=teal]
m_3 = mark_angle(B, C, D) [color=teal]
m_4 = mark_angle(C, D, E) [color=teal]
m_5 = mark_angle(D, E, F) [color=teal]
m_6 = mark_angle(E, F, G) [color=teal]

gap = dist(A, G)
claim G = A [name=closure]
claim AB·AB = BC·BC
claim BC·BC = CD·CD
claim CD·CD = DE·DE
claim DE·DE = EF·EF
claim EF·EF = FG·FG
