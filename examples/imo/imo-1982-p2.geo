@version 2
@writeup "## IMO 1982 P2\n\nA non-isosceles triangle $A_1A_2A_3$ is given with sides $a_1$, $a_2$, $a_3$ ($a_i$ is the side opposite $A_i$). For all $i=1,2,3$, $M_i$ is the midpoint of side $a_i$, and $T_i$ is the point where the incircle touches side $a_i$. Denote by $S_i$ the reflection of $T_i$ in the interior bisector of angle $A_i$. Prove that the lines $M_1S_1$, $M_2S_2$, and $M_3S_3$ are concurrent.\n"
@title "IMO 1982 P2"
# Reflections of the three incircle contacts in the angle bisectors

A_2 = (-4, 0)
A_3 = (4, 0)
A_1 = (-1.6, 3.2)
a_1 = segment(A_2, A_3) [label="a_1", label_angle=245, label_dist=10]
a_2 = segment(A_3, A_1) [label="a_2", label_angle=85, label_dist=13]
a_3 = segment(A_1, A_2) [label="a_3", label_angle=195, label_dist=15]
I = incenter(A_1, A_2, A_3)
w = incircle(A_1, A_2, A_3) [color=gray]
M_1 = midpoint(A_2, A_3)
M_2 = midpoint(A_3, A_1)
M_3 = midpoint(A_1, A_2) [label_angle=145, label_dist=15]
T_1 = foot(I, a_1) [label_angle=270, label_dist=10]
T_2 = foot(I, a_2)
T_3 = foot(I, a_3)
b_1 = segment(A_1, I) [color=gray, dash=dashed]
b_2 = segment(A_2, I) [color=gray, dash=dashed]
b_3 = segment(A_3, I) [color=gray, dash=dashed]
S_1 = reflect(T_1, b_1) [label_angle=105, label_dist=10]
S_2 = reflect(T_2, b_2)
S_3 = reflect(T_3, b_3) [label_angle=30, label_dist=8]
l_1 = line(M_1, S_1) [color=blue]
l_2 = line(M_2, S_2) [color=teal]
l_3 = line(M_3, S_3) [color=purple]

claim concurrent(l_1, l_2, l_3)
