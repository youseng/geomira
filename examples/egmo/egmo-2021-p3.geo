@version 2
@writeup "## EGMO 2021 P3\n\nLet $ABC$ be a triangle with an obtuse angle at $A$. Let $E$ and $F$ be the intersections of the external bisector of angle $A$ with the altitudes of $ABC$ through $B$ and $C$ respectively. Let $M$ and $N$ be the points on the segments $EC$ and $FB$ respectively such that $\\angle EMA=\\angle BCA$ and $\\angle ANF=\\angle ABC$. Prove that the points $E, F, N, M$ lie on a circle.\n"
@title "EGMO 2021 P3"
# An external bisector and the two altitudes

A = (-1.1, 2)
B = (-4, 0)
C = (4, 0)
abc = polygon(A, B, C)
a = ext_bisector(B, A, C) [color=gray]
E = intersect(a, perp(B, line(A, C))) [label_angle=25, label_dist=11]
F = intersect(a, perp(C, line(A, B))) [label_angle=270, label_dist=12]
h = line(E, B) [color=teal]
k = line(F, C) [color=teal]
u = segment(E, C) [color=blue]
v = segment(F, B) [color=blue]
M = intersect(u, rotate(parallel(A, line(E, C)), A, -angle(B, C, A))) [label_angle=270]
N = intersect(v, rotate(parallel(A, line(F, B)), A, angle(A, B, C)))
s = segment(M, A) [color=purple]
t = segment(N, A) [color=purple]

claim EFNM cyclic
