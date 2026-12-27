@version 2
@writeup "## IGO 2017 Intermediate P2\n\nTwo circles $\\omega_1,\\omega_2$ intersect at $A,B$. An arbitrary line through $B$ meets $\\omega_1,\\omega_2$ at $C,D$ respectively. The points $E,F$ are chosen on $\\omega_1,\\omega_2$ respectively so that $CE=CB,\\ BD=DF$. Suppose that $BF$ meets $\\omega_1$ at $P$, and $BE$ meets $\\omega_2$ at $Q$. Prove that $A,P,Q$ are collinear.\n"
@title "IGO 2017 Intermediate P2"
# Equal chords on two intersecting circles
# Keep B distinct from both reflected chord endpoints E and F.

O_1 = (-2, 0) [hidden]
O_2 = (2, 0) [hidden]
A = (0.3, 2.3) [label_angle=289, label_dist=14]
ω_1 = circle(O_1, A) [color=blue, label="ω_1", label_angle=119, label_dist=36]
ω_2 = circle(O_2, A) [color=teal, label="ω_2"]
B = intersect(ω_1, ω_2, other(A))
C = on(ω_1, 207)
D = intersect(line(C, B), ω_2, other(B))
s_1 = segment(C, D)
E = reflect(B, line(O_1, C))
F = reflect(B, line(O_2, D))
s_2 = segment(C, E)
s_3 = segment(D, F)
t_1 = mark_segment(C, E)
t_2 = mark_segment(C, B)
t_3 = mark_segment(B, D, 2)
t_4 = mark_segment(D, F, 2)
P = intersect(line(B, F), ω_1, other(B)) [label_angle=296, label_dist=15]
Q = intersect(line(B, E), ω_2, other(B)) [label_angle=355, label_dist=14]
s_4 = segment(P, F) [color=gray]
s_5 = segment(B, E) [color=gray]

claim collinear(A, P, Q)
