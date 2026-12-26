@version 2
@writeup "## IMO 1981 P1\n\n$P$ is a point inside a given triangle $ABC$. $D$, $E$, $F$ are the feet of the perpendiculars from $P$ to the lines $BC$, $CA$, $AB$ respectively. Find all $P$ for which\n\n$$\\frac{BC}{PD}+\\frac{CA}{PE}+\\frac{AB}{PF}$$\n\nis least.\n"
@title "IMO 1981 P1"
# Three perpendiculars from a variable interior point

B = (-4, 0)
C = (4, 0)
A = (-1.2, 5.7)
abc = polygon(A, B, C)
P = (0.3, 2.25)
D = foot(P, line(B, C))
E = foot(P, line(C, A))
F = foot(P, line(A, B))
pd = segment(P, D) [color=blue]
pe = segment(P, E) [color=teal]
pf = segment(P, F) [color=purple]
d = mark_right(P, D, B)
e = mark_right(P, E, C)
f = mark_right(P, F, A)
