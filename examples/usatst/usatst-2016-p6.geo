@version 2
@writeup "## USA TST 2016 P6\n\nLet $ABC$ be an acute scalene triangle and let $P$ be a point in its interior. Let $A_1$, $B_1, C_1$ be projections of $P$ onto triangle sides $BC, CA, AB$, respectively. Find the locus of points $P$ such that $AA_1, BB_1, CC_1$ are concurrent and $\\angle PAB+\\angle PBC + \\angle PCA = 90$.\n"
@title "USA TST 2016 P6"
# The locus defined by three projections and an angle sum
# Source: https://web.evanchen.cc/exams/IMO-2016-TST.pdf

A = (-3.5, 5)
B = (-4, 0)
C = (4, 0)
abc = polygon(A, B, C)
P = (-1.994470189049764, 1.814979534354973) [label_angle=20, label_dist=11]
A_1 = foot(P, B, C)
B_1 = foot(P, C, A)
C_1 = foot(P, A, B)
pa = segment(P, A_1) [color=gray, dash=dashed]
pb = segment(P, B_1) [color=gray, dash=dashed]
pc = segment(P, C_1) [color=gray, dash=dashed]
a = segment(A, A_1) [color=blue]
b = segment(B, B_1) [color=blue]
c = segment(C, C_1) [color=blue]
K = intersect(a, b) [label=""]
ap = segment(A, P) [color=teal]
bp = segment(B, P) [color=teal]
cp = segment(C, P) [color=teal]
α = mark_angle(P, A, B) [color=teal]
β = mark_angle(P, B, C) [color=teal]
γ = mark_angle(P, C, A) [color=teal]
# Move P such that angle(P, A, B) + angle(P, B, C) + angle(P, C, A) = 90 and dist(K, line(C, C_1)) = 0
