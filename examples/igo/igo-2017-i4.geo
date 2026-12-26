@version 2
@writeup "## IGO 2017 Intermediate P4\n\nIn the isosceles triangle $ABC$ ($AB=AC$), let $l$ be a line parallel to $BC$ through $A$. Let $D$ be an arbitrary point on $l$. Let $E,F$ be the feet of perpendiculars through $A$ to $BD,CD$ respectively. Suppose that $P,Q$ are the images of $E,F$ on $l$. Prove that $AP+AQ\\le AB$.\n"
@title "IGO 2017 Intermediate P4"
# Two pairs of orthogonal projections

B = (-4, 0)
C = (4, 0)
A = on(perp_bisector(B, C), 5/8)
abc = polygon(A, B, C)
t_1 = mark_segment(A, B)
t_2 = mark_segment(A, C)
l = parallel(A, line(B, C)) [label="l", color=blue, label_angle=13, label_dist=43]
D = on(l, 9/10)
E = foot(A, B, D)
F = foot(A, C, D)
P = foot(E, l)
Q = foot(F, l)
s_1 = segment(B, D) [color=gray]
s_2 = segment(C, D) [color=gray]
s_3 = segment(A, E) [color=teal]
s_4 = segment(A, F) [color=purple]
s_5 = segment(E, P) [color=teal]
s_6 = segment(F, Q) [color=purple]
r_1 = mark_right(A, E, D) [color=teal]
r_2 = mark_right(A, F, D) [color=purple]
r_3 = mark_right(E, P, D) [color=teal]
r_4 = mark_right(F, Q, D) [color=purple]
