@version 2
@writeup "## Iran TST 2015 P8\n\nPoint $D$ is the intersection point of the angle bisector of vertex $A$ with side $BC$ of triangle $ABC$, and point $E$ is the tangency point of the inscribed circle of triangle $ABC$ with side $BC$. $A_1$ is a point on the circumcircle of triangle $ABC$ such that $AA_1\\parallel BC$. If we denote by $T$ the second intersection point of line $EA_1$ with the circumcircle of triangle $AED$ and by $I$ the incenter of triangle $ABC$, prove that $IT=IA$.\n"
@title "Iran TST 2015 P8"
# A parallel chord and an incircle contact
# Source: https://www.scribd.com/document/776868664/Iran-IMO-Booklet-2000-24

# Keep the two parallel-chord endpoints distinct and D different from E.

# Test 2, day 1, problem 2.

# 2015 Team Selection Test, p. 21.

B = (-4, 0)
C = (4, 0)
A = (-3.875, 4.375)
abc = polygon(A, B, C)

I = incenter(A, B, C)
D = intersect(line(A, I), segment(B, C))
E = foot(I, line(B, C))
i = circle(I, E) [color=teal]
w = circumcircle(A, B, C) [color=gray]
A_1 = reflect(A, perp_bisector(B, C))
u = circumcircle(A, E, D) [color=blue]
T = intersect(line(E, A_1), u, other(E))
aa = segment(A, A_1)
ea = segment(E, A_1) [color=blue]
ad = segment(A, D) [color=purple]
ie = segment(I, E) [color=gray, dash=dashed]
it = segment(I, T) [color=purple]

claim IT = IA
