@version 2
@writeup "## ISL 2011 G6\n\nLet $ABC$ be a triangle with $AB=AC$, and let $D$ be the midpoint of $AC$. The angle bisector of $\\angle BAC$ intersects the circle through $D$, $B$, and $C$ in a point $E$ inside the triangle $ABC$. The line $BD$ intersects the circle through $A$, $E$, and $B$ in two points $B$ and $F$. The lines $AF$ and $BE$ meet at a point $I$, and the lines $CI$ and $BD$ meet at a point $K$.\n\nShow that $I$ is the incenter of triangle $KAB$.\n"
@title "ISL 2011 G6"
# An isosceles triangle and two successive intersections

B = (-4, 0)
C = (4, 0)
A = on(perp_bisector(B, C), 9/10)
abc = polygon(A, B, C)
D = midpoint(A, C)
u = circumcircle(D, B, C) [color=blue]
E = arc_midpoint(u, B, C, D)
w = circumcircle(A, E, B) [color=teal]
b = line(B, D) [color=blue]
F = intersect(b, w, other(B))
f = line(A, F) [color=teal]
I = intersect(f, line(B, E))
K = intersect(line(C, I), b)
s_1 = segment(A, E) [color=gray, dash=dashed]
s_2 = segment(B, E) [color=purple]
s_3 = segment(C, K) [color=purple]

claim I = incenter(K, A, B)
