@version 2
@writeup "## USA TSTST 2026 P1\n\nLet $ABC$ be an acute scalene triangle. Let $O$ be the circumcenter of $ABC$, $D$ be the foot of the altitude from $A$ to $BC$, and $P$ be a point on line $AO$ not lying on the circumcircle of $ABC$. The circle with diameter $AP$ intersects the circumcircle of $BCP$ at $E \\neq P$, and the line through $A$ parallel to $BC$ at $F \\neq A$. Prove that $D$, $E$, and $F$ are collinear.\n"
@title "USA TSTST 2026 P1"
# A circle with diameter on the circumcenter line
# Source: https://github.com/usa-tst-public/USA-TST-Archive/blob/bc728288790e62c16a0026a11ab4cc1b034519ac/TSTST2026Problems.pdf

# Keep F distinct from A, P off BC and both circles defined.

A = (-1.75, 4.25)
B = (-4, 0) [label_angle=315, label_dist=10]
C = (4, 0)
abc = polygon(A, B, C)
O = circumcenter(A, B, C)
D = foot(A, B, C)
ad = segment(A, D)
m = mark_right(A, D, C)
w = circle(O, A) [color=gray, dash=dashed]
P = on(line(A, O), 247/100)
ap = segment(A, P)
u = diameter_circle(A, P) [color=blue]
v = circumcircle(B, C, P) [color=teal]
l = parallel(A, line(B, C)) [color=gray]
E = intersect(u, v, other(P)) [label_angle=187, label_dist=16]
F = foot(P, l) [label_angle=116, label_dist=18]
ef = segment(E, F) [color=purple]

claim D, E, F collinear
