@version 2
@writeup "## ISL 2010 G1\n\nLet $ABC$ be an acute triangle with $D,E,F$ the feet of the altitudes lying on $BC,CA,AB$ respectively. One of the intersection points of the line $EF$ and the circumcircle is $P$. The lines $BP$ and $DF$ meet at point $Q$.\n\nProve that $AP=AQ$.\n"
@title "ISL 2010 G1"
# A line through two altitude feet

A = (-2, 5.8)
B = (-4, 0)
C = (4, 0)
abc = polygon(A, B, C)
D = foot(A, B, C)
E = foot(B, C, A)
F = foot(C, A, B)
s_1 = segment(A, D) [color=gray, dash=dashed]
s_2 = segment(B, E) [color=gray, dash=dashed]
s_3 = segment(C, F) [color=gray, dash=dashed]
w = circumcircle(A, B, C) [color=blue]
l = line(E, F) [color=teal]
P = intersect(l, w, along(-))
Q = intersect(line(B, P), line(D, F))
s_4 = segment(B, P) [color=teal]
s_5 = segment(D, F) [color=teal]
s_6 = segment(A, P) [color=purple]
s_7 = segment(A, Q) [color=purple]

claim AP = AQ
