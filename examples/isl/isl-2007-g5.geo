@version 2
@writeup "## ISL 2007 G5\n\nLet $ABC$ be a fixed triangle, and let $A_1$, $B_1$, $C_1$ be the midpoints of sides $BC$, $CA$, $AB$, respectively. Let $P$ be a variable point on the circumcircle. Let lines $PA_1$, $PB_1$, $PC_1$ meet the circumcircle again at $A'$, $B'$, $C'$ respectively. Assume that the points $A$, $B$, $C$, $A'$, $B'$, $C'$ are distinct, and lines $AA'$, $BB'$, $CC'$ form a triangle.\n\nProve that the area of this triangle does not depend on $P$.\n"
@title "ISL 2007 G5"
# Three chords through side midpoints

A = (-1, 6)
B = (-4, 0)
C = (4, 0)
abc = polygon(A, B, C)
A_1 = midpoint(B, C)
B_1 = midpoint(C, A)
C_1 = midpoint(A, B)
w = circumcircle(A, B, C) [color=gray]
P = on(w, 265)
A' = intersect(line(P, A_1), w, other(P))
B' = intersect(line(P, B_1), w, other(P))
C' = intersect(line(P, C_1), w, other(P))
s_1 = segment(P, A') [color=gray, dash=dashed]
s_2 = segment(P, B') [color=gray, dash=dashed]
s_3 = segment(P, C') [color=gray, dash=dashed]
a = line(A, A') [color=blue]
b = line(B, B') [color=blue]
c = line(C, C') [color=blue]
X = intersect(b, c)
Y = intersect(c, a)
Z = intersect(a, b)
q = polygon(X, Y, Z) [color=teal]
