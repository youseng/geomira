@version 2
@writeup "## Lengths and cross ratios\n\nOpen **Objects → Claims** to read six checks. Move $A$, $B$ or $P$ and see which values stay fixed.\n\n$E$ and $C$ trisect $AB$, and $M$ is its midpoint. Project $A,B,C,M$ from $P$ to compare the point and line cross ratios.\n\nUse **Text** to edit a claim. For example, try $AB/AE=4$ in place of $AB/AE=3$."
@title "Lengths and cross ratios"

A = (-4.5, -1.5) [label_angle=144]
B = (4.5, -1.5) [label_angle=28]
P = (-0.75, 2.75) [label_angle=12]
M = midpoint(A, B) [label_angle=58, color=purple]
C = homothety(B, A, 2/3) [label_angle=58, color=teal]
E = homothety(B, A, 1/3) [label_angle=58, color=teal]
side = segment(A, B) [color=blue]
l = line(P, A) [color=gray]
m = line(P, B) [color=gray]
n = line(P, C) [color=teal]
r = line(P, M) [color=purple]

claim AM/MB = AE/EC
claim AB/AE = 3
claim cross_ratio(A, B, C, M) = 2
claim cross_ratio_lines(l, m, n, r, 2)
claim AM·EC = MB·AE
claim AE + EB = AB
