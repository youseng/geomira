@version 2
@writeup "## ISL 2022 G2\n\nIn the acute-angled triangle $ABC$, the point $F$ is the foot of the altitude from $A$, and $P$ is a point on the segment $AF$. The lines through $P$ parallel to $AC$ and $AB$ meet $BC$ at $D$ and $E$, respectively. Points $X\\ne A$ and $Y\\ne A$ lie on the circles $ABD$ and $ACE$, respectively, such that $DA=DX$ and $EA=EY$.\n\nProve that $B$, $C$, $X$ and $Y$ are concyclic.\n"
@title "ISL 2022 G2"
# Parallels through a point on an altitude

A = (-1, 6)
B = (-4, 0)
C = (4, 0)
abc = polygon(A, B, C)
F = foot(A, B, C)
P = on(segment(A, F), 2/5)
D = intersect(parallel(P, line(A, C)), line(B, C))
E = intersect(parallel(P, line(A, B)), line(B, C))
s_1 = segment(A, F) [color=gray]
s_2 = segment(P, D) [color=gray]
s_3 = segment(P, E) [color=gray]
u = circumcircle(A, B, D) [color=blue]
v = circumcircle(A, C, E) [color=teal]
X = intersect(u, circle(D, A), other(A))
Y = intersect(v, circle(E, A), other(A))
s_4 = segment(D, A) [color=blue]
s_5 = segment(D, X) [color=blue]
s_6 = segment(E, A) [color=teal]
s_7 = segment(E, Y) [color=teal]

claim BCXY cyclic
