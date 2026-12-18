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
E = intersect(bisector(B, A, C), u, same_side(A, line(B, C)))
w = circumcircle(A, E, B) [color=teal]
F = intersect(line(B, D), w, other(B))
I = intersect(line(A, F), line(B, E))
K = intersect(line(C, I), line(B, D))
s_1 = segment(A, E) [color=gray, dash=dashed]
b = line(B, D) [color=blue]
f = line(A, F) [color=teal]
s_2 = segment(B, E) [color=purple]
s_3 = segment(C, K) [color=purple]

claim I = incenter(K, A, B)
