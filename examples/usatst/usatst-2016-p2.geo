@version 2
@writeup "## USA TST 2016 P2\n\nLet $ABC$ be a scalene triangle with circumcircle $\\Omega$, and suppose the incircle of $ABC$ touches $BC$ at $D$. The angle bisector of $\\angle A$ meets $BC$ and $\\Omega$ at $K$ and $M$. The circumcircle of $\\triangle DKM$ intersects the $A$-excircle at $S_1, S_2$, and $\\Omega$ at $T \\neq M$. Prove that line $AT$ passes through either $S_1$ or $S_2$.\n"
@title "USA TST 2016 P2"
# An angle bisector, an excircle and two circumcircles
# Source: https://web.evanchen.cc/exams/IMO-2016-TST.pdf

A = (-5.5, -4.5)
B = (0, -4) [label_angle=255, label_dist=8]
C = (0, 4)
abc = polygon(A, B, C)
Ω = circumcircle(A, B, C) [color=gray, label="Ω"]
I = incenter(A, B, C) [hidden]
D = foot(I, B, C) [label_angle=195, label_dist=8]
w = circle(I, D) [color=gray]
h_0 = line(A, I) [hidden]
K = intersect(h_0, segment(B, C))
M = intersect(h_0, Ω, other(A))
am = segment(A, M)
u = circumcircle(D, K, M) [color=blue]
J = excenter(A, B, C) [hidden]
v = circle(J, foot(J, B, C)) [color=teal]
S_1 = intersect(u, v, near(M)) [label_angle=70, label_dist=13]
S_2 = intersect(u, v, other(S_1)) [label_angle=270, label_dist=10]
T = intersect(u, Ω, other(M)) [label_angle=295, label_dist=10]
at = line(A, T) [color=purple]
