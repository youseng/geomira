@version 2
@writeup "## Iran TST 2024 P7\n\nTwo triangles $ABC$ and $C'B'A$ are congruent. $M$ is the midpoint of $AB$ and the extension of $CB'$ beyond $B'$ passes through $M$. Point $F$ lies on the arc $MC$ (which does not contain $B$) of circumcircle of $BMC$ in such a way that $\\angle FB'A=90^\\circ$, $\\angle C'CB'\\ne90^\\circ$. Prove that $\\angle B'C'C=\\angle CAF$.\n"
@title "Iran TST 2024 P7"
# Two congruent triangles with a common vertex
# Source: https://www.scribd.com/document/776868664/Iran-IMO-Booklet-2000-24

# Exam 2, day 1, problem 1.

# 2024 Team Selection Test, p. 14.

A = (-4, 0)
B = (4, 0)
C = (3.25, 8)
abc = polygon(A, B, C)
M = midpoint(A, B) [label_angle=25, label_dist=14]
B' = intersect(segment(C, M), circle(A, dist(B, C)), near(C))
C' = intersect(circle(A, C), circle(B', dist(A, B)), same_side(B, line(A, B')))
abc' = polygon(C', B', A) [color=teal]
cm = segment(C, M) [color=gray]
u = circumcircle(B, M, C) [color=blue]
F = intersect(perpendicular(B', line(B', A)), u, opposite_side(B, line(M, C)))
fb = segment(F, B') [color=gray]
cc = segment(C, C') [color=purple]
af = segment(A, F) [color=purple]

claim angle(B', C', C) = angle(C, A, F)
