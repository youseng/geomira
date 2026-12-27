@version 2
@writeup "## RMM 2016 P1\n\nLet $ABC$ be a triangle and let $D$ be a point on the segment $BC, D \\neq B$ and $D \\neq C$. The circle $ABD$ meets the segment $AC$ again at an interior point $E$. The circle $ACD$ meets the segment $AB$ again at an interior point $F$. Let $A^{\\prime}$ be the reflection of $A$ in the line $BC$. The lines $A^{\\prime}C$ and $DE$ meet at $P$, and the lines $A^{\\prime}B$ and $DF$ meet at $Q$. Prove that the lines $AD, BP$ and $CQ$ are concurrent (or all parallel).\n"
@title "RMM 2016 P1"
# A reflection, two secants and three lines
# Keep E and F on the two sides. For the other conclusion choose Parallel lines.

A = (-3.2, 6.7) [label_angle=150, label_dist=19]
B = (-5, 0)
C = (5, 0)
abc = polygon(A, B, C)
D = on(segment(B, C), 7/25) [label_angle=210, label_dist=12]
u = circumcircle(A, B, D) [color=blue]
v = circumcircle(A, C, D) [color=teal]
E = intersect(segment(A, C), u, other(A)) [label_angle=195, label_dist=10]
F = intersect(segment(A, B), v, other(A))
A' = reflect(A, line(B, C))
a = line(A', C) [color=gray]
b = line(A', B) [color=gray]
c = line(D, E) [color=blue]
e = line(D, F) [color=teal]
P = intersect(a, c)
Q = intersect(b, e)
g = line(A, D) [color=purple]
h = line(B, P) [color=purple]
k = line(C, Q) [color=purple]
T = intersect(g, h) [hidden]

claim AD, BP, CQ concurrent
