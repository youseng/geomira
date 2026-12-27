@version 2
@writeup "## USA TST 2016 P6\n\nLet $ABC$ be an acute scalene triangle and let $P$ be a point in its interior. Let $A_1$, $B_1, C_1$ be projections of $P$ onto triangle sides $BC, CA, AB$, respectively. Find the locus of points $P$ such that $AA_1, BB_1, CC_1$ are concurrent and $\\angle PAB+\\angle PBC + \\angle PCA = 90$.\n"
@title "USA TST 2016 P6"
# Candidate 2
# Explore freely in the standard diagram first. This candidate follows the acute scalene triangle. Check both concurrency and the angle sum.
# Source: https://web.evanchen.cc/exams/IMO-2016-TST.pdf

A = (-3.5, 5)
B = (-4, 0)
C = (4, 0)
abc = polygon(A, B, C)
P = circumcenter(A, B, C) [label_angle=135, label_dist=10]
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

claim concurrent(a,b,c)
T_0 = rotate(A, B, angle(P,A,B)+angle(P,B,C)+angle(P,C,A)) [hidden]
claim perpendicular(line(A,B),line(B,T_0))
