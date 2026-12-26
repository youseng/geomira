@version 2
@writeup "## IMO 2008 P1\n\nAn acute-angled triangle $ABC$ has orthocentre $H$. The circle passing through $H$ with centre the midpoint of $BC$ intersects the line $BC$ at $A_1$ and $A_2$. Similarly, the circle passing through $H$ with centre the midpoint of $CA$ intersects the line $CA$ at $B_1$ and $B_2$, and the circle passing through $H$ with centre the midpoint of $AB$ intersects the line $AB$ at $C_1$ and $C_2$. Show that $A_1, A_2, B_1, B_2, C_1, C_2$ lie on a circle.\n"
@title "IMO 2008 P1"
# Three circles through the orthocentre

A = (-1.8, 5.6)
B = (-4, 0)
C = (4, 0)
abc = polygon(A, B, C)
H = orthocenter(A, B, C)
A_0 = midpoint(B, C)
B_0 = midpoint(C, A)
C_0 = midpoint(A, B) [label_angle=0]
ω_a = circle(A_0, H) [color=blue]
ω_b = circle(B_0, H) [color=teal]
ω_c = circle(C_0, H) [color=purple]
A_1 = intersect(line(B, C), ω_a, near(B))
A_2 = intersect(line(B, C), ω_a, other(A_1)) [label_angle=315]
B_1 = intersect(line(C, A), ω_b, near(C)) [label_angle=0, label_dist=10]
B_2 = intersect(line(C, A), ω_b, other(B_1))
C_1 = intersect(line(A, B), ω_c, near(A))
C_2 = intersect(line(A, B), ω_c, other(C_1)) [label_angle=30]

claim A_1, A_2, B_1, B_2, C_1, C_2 cyclic
