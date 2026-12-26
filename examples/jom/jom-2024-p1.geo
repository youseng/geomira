@version 2
@writeup "## JOM 2024 P1\n\nConsider $\\triangle MAB$ with a right angle at $A$ and circumcircle $\\omega$. Take any chord $CD$ perpendicular to $AB$ such that $A, C, B, D, M$ lie on $\\omega$ in this order. Let $AC$ and $MD$ intersect at point $E$, and let $O$ be the circumcenter of $\\triangle EMC$. Show that if $J$ is the intersection of $BC$ and $OM$, then $JB = JM$.\n"
@title "JOM 2024 P1"
# A chord perpendicular to a leg of a right triangle
# Source: https://artofproblemsolving.com/community/c6h3266328p30037318

A = (0, 0)
B = (8, 0)
M = on(perp(A, line(A, B)), 11/10)
abm = polygon(A, B, M)
a = mark_right(M, A, B)
ω = circumcircle(M, A, B) [color=blue, label="ω"]
S = intersect(ω, perp_bisector(A, B), opposite_side(M, line(A, B))) [hidden]
C = on(arc(A, S, B), 3, 1)
D = intersect(ω, perp(C, line(A, B)), other(C))
cd = segment(C, D) [color=blue]
d = mark_right(D, foot(C, A, B), B) [color=blue]
E = intersect(line(A, C), line(M, D))
ec = segment(E, C) [color=teal]
ed = segment(E, D) [color=teal]
u = circumcircle(E, M, C) [color=teal, dash=dashed]
O = center(u)
J = intersect(line(B, C), line(O, M))
jb = segment(J, B) [color=purple]
jm = segment(J, M) [color=purple]

claim JB = JM
