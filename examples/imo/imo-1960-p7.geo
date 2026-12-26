@version 2
@writeup "## IMO 1960 P7\n\nAn isosceles trapezoid with bases $a$ and $c$ and altitude $h$ is given.\n\n(a) On the axis of symmetry of this trapezoid, find all points $P$ such that both legs of the trapezoid subtend right angles at $P$.\n\n(b) Calculate the distance of $P$ from either base.\n\n(c) Determine under what conditions such points $P$ actually exist. (Discuss various cases that might arise.)\n"
@title "IMO 1960 P7"
# The symmetry axis of an isosceles trapezoid

A = (-4, -2.8) [label=""]
B = (4, -2.8) [label=""]
U = midpoint(A, B) [hidden]
V = on(perp_bisector(A, B), 7/10) [label="", color=teal]
D = on(line(V, translate(A, U, V)), 3/8) [label=""]
C = reflect(D, V) [label=""]
a = segment(A, B) [label="a", label_angle=225, label_dist=17]
c = segment(C, D) [label="c", label_angle=135, label_dist=17]
bc = segment(B, C)
ad = segment(A, D)
g = line(U, V) [color=gray, dash=dashed]
h = segment(U, V) [label="h", label_angle=0, color=teal]
t_1 = mark_segment(A, D)
t_2 = mark_segment(B, C)
u = mark_right(A, U, V) [color=teal]
