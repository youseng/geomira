@version 2
@writeup "## ISL 2008 G1\n\nIn an acute-angled triangle $ABC$, point $H$ is the orthocentre and $A_0$, $B_0$, $C_0$ are the midpoints of the sides $BC$, $CA$, $AB$, respectively. Consider three circles passing through $H$: $\\omega_a$ around $A_0$, $\\omega_b$ around $B_0$ and $\\omega_c$ around $C_0$. The circle $\\omega_a$ intersects the line $BC$ at $A_1$ and $A_2$; $\\omega_b$ intersects $CA$ at $B_1$ and $B_2$; $\\omega_c$ intersects $AB$ at $C_1$ and $C_2$.\n\nShow that the points $A_1$, $A_2$, $B_1$, $B_2$, $C_1$, $C_2$ lie on a circle.\n"
@title "ISL 2008 G1"
# Three circles through the orthocentre

A = (-1.8, 5.6)
B = (-4, 0)
C = (4, 0)
abc = polygon(A, B, C)
H = orthocenter(A, B, C)
A_0 = midpoint(B, C)
B_0 = midpoint(C, A)
C_0 = midpoint(A, B)
ω_a = circle(A_0, H) [color=blue]
ω_b = circle(B_0, H) [color=teal]
ω_c = circle(C_0, H) [color=purple]
A_1 = intersect(line(B, C), ω_a, near(B))
A_2 = intersect(line(B, C), ω_a, other(A_1))
B_1 = intersect(line(C, A), ω_b, near(C))
B_2 = intersect(line(C, A), ω_b, other(B_1))
C_1 = intersect(line(A, B), ω_c, near(A))
C_2 = intersect(line(A, B), ω_c, other(C_1))

claim A_1, A_2, B_1, B_2, C_1, C_2 cyclic
