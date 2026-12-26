@version 2
@writeup "## IGO 2018 Intermediate P3\n\nLet $\\omega_1,\\omega_2$ be two circles with centers $O_1$ and $O_2$, respectively. These two circles intersect each other at points $A$ and $B$. Line $O_1B$ intersects $\\omega_2$ for the second time at point $C$, and line $O_2A$ intersects $\\omega_1$ for the second time at point $D$. Let $X$ be the second intersection of $AC$ and $\\omega_1$. Also $Y$ is the second intersection point of $BD$ and $\\omega_2$. Prove that $CX = DY$.\n"
@title "IGO 2018 Intermediate P3"
# Two secants through the centers of intersecting circles

O_1 = (-1.6, -1.2) [label_angle=90]
O_2 = (1.6, 1.2)
A = (-1.22, 0.96)
ω_1 = circle(O_1, A) [color=blue, label="ω_1"]
ω_2 = circle(O_2, A) [color=teal, label="ω_2"]
B = intersect(ω_1, ω_2, other(A))
C = intersect(line(O_1, B), ω_2, other(B))
D = intersect(line(O_2, A), ω_1, other(A))
s_1 = segment(O_1, C) [color=gray]
s_2 = segment(O_2, D) [color=gray]
s_3 = segment(A, C) [color=purple]
s_4 = segment(B, D) [color=purple]
X = intersect(line(A, C), ω_1, other(A))
Y = intersect(line(B, D), ω_2, other(B))

claim CX = DY
