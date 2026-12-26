@version 2
@writeup "## EGMO 2022 P1\n\nLet $ABC$ be an acute-angled triangle in which $BC<AB$ and $BC<CA$. Let point $P$ lie on segment $AB$ and point $Q$ lie on segment $AC$ such that $P \\neq B, Q \\neq C$ and $BQ=BC=CP$. Let $T$ be the circumcentre of triangle $APQ, H$ the orthocentre of triangle $ABC$, and $S$ the point of intersection of the lines $BQ$ and $CP$. Prove that $T, H$ and $S$ are collinear.\n"
@title "EGMO 2022 P1"
# An orthocentre and a circumcentre on two crossing chords

A = (-1.1, 10.2)
B = (-4, 0)
C = (4, 0)
abc = polygon(A, B, C)
P = intersect(circle(C, B), segment(A, B), other(B))
Q = intersect(circle(B, C), segment(A, C), other(C))
T = circumcenter(A, P, Q) [label_angle=180]
H = orthocenter(A, B, C)
u = segment(B, Q) [color=teal]
v = segment(C, P) [color=teal]
S = intersect(u, v) [label_angle=200, label_dist=12]
s = segment(P, Q)
ω = circumcircle(A, P, Q) [color=blue]
h = segment(A, H) [color=gray, dash=dashed]

claim THS collinear
