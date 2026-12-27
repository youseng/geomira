@version 2
@writeup "## RMM 2016 P1\n\nLet $ABC$ be a triangle and let $D$ be a point on the segment $BC, D \\neq B$ and $D \\neq C$. The circle $ABD$ meets the segment $AC$ again at an interior point $E$. The circle $ACD$ meets the segment $AB$ again at an interior point $F$. Let $A^{\\prime}$ be the reflection of $A$ in the line $BC$. The lines $A^{\\prime}C$ and $DE$ meet at $P$, and the lines $A^{\\prime}B$ and $DF$ meet at $Q$. Prove that the lines $AD, BP$ and $CQ$ are concurrent (or all parallel).\n"
@title "RMM 2016 P1"
# Parallel lines
# This example starts with all three lines parallel. Compare the two parallelisms with the finite meeting in the standard diagram.

A = (-2, 2*sqrt(17))
B = (-6, 0)
C = (6, 0)
abc = polygon(A, B, C)
D = on(segment(B, C), 1/2)
u = circumcircle(A, B, D) [color=blue]
v = circumcircle(A, C, D) [color=teal]
E = intersect(segment(A, C), u, other(A)) [label_angle=195, label_dist=10]
F = intersect(segment(A, B), v, other(A)) [label_angle=180, label_dist=10]
A' = reflect(A, line(B, C)) [label_angle=0, label_dist=10]
a = line(A', C) [color=gray]
b = line(A', B) [color=gray]
c = line(D, E) [color=blue]
e = line(D, F) [color=teal]
P = intersect(a, c) [label_angle=135, label_dist=10]
Q = intersect(b, e)
g = line(A, D) [color=purple]
h = line(B, P) [color=purple]
k = line(C, Q) [color=purple]

claim g ∥ h
claim g ∥ k
