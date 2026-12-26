@version 2
@writeup "## IMO 1960 P4\n\nConstruct triangle $ABC$, given $h_a$, $h_b$ (the altitudes from $A$ and $B$) and $m_a$, the median from vertex $A$.\n"
@title "IMO 1960 P4"
# Two altitudes and a median

A = (-3, 2) [label=""]
D = (1, 2) [label=""]
B = (-3, 0) [label=""]
E = (2, 0) [label=""]
C = (-3, -2) [label=""]
F = (3, -2) [label=""]
h_a = segment(A, D) [color=blue, width=2, label="h_a", label_angle=90]
h_b = segment(B, E) [color=teal, width=2, label="h_b", label_angle=90]
m_a = segment(C, F) [color=purple, width=2, label="m_a", label_angle=90]
