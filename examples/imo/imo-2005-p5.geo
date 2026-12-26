@version 2
@writeup "## IMO 2005 P5\n\nLet $ABCD$ be a fixed convex quadrilateral with $BC = DA$ and $BC$ not parallel with $DA$. Let two variable points $E$ and $F$ lie of the sides $BC$ and $DA$, respectively and satisfy $BE = DF$. The lines $AC$ and $BD$ meet at $P$, the lines $BD$ and $EF$ meet at $Q$, the lines $EF$ and $AC$ meet at $R$.\n\nProve that the circumcircles of the triangles $PQR$, as $E$ and $F$ vary, have a common point other than $P$.\n"
@title "IMO 2005 P5"
# A variable line cutting both diagonals of a quadrilateral

A = (-4, 0)
B = (4, 0)
C = (3.5, 5)
D = on(circle(A, dist(B, C)), 49)
q = polygon(A, B, C, D)
E = on(segment(B, C), 17/50)
F = divide(D, A, dist(B, E) / dist(D, A))
ac = segment(A, C) [color=gray]
bd = segment(B, D) [color=gray]
ef = segment(E, F) [color=teal]
P = intersect(ac, bd)
Q = intersect(line(B, D), line(E, F))
R = intersect(line(A, C), line(E, F))
ω = circumcircle(P, Q, R) [color=blue]
u = mark_segment(B, E)
v = mark_segment(D, F)
# Slide E along BC while keeping ABCD fixed.
