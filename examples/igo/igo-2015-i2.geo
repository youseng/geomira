@version 2
@writeup "## IGO 2015 Intermediate P2\n\nIn acute-angled triangle $ABC$, $BH$ is the altitude of the vertex $B$. The points $D$ and $E$ are midpoints of $AB$ and $AC$ respectively. Suppose that $F$ be the reflection of $H$ with respect to $ED$. Prove that the line $BF$ passes through circumcenter of $ABC$.\n"
@title "IGO 2015 Intermediate P2"
# Reflecting the foot of an altitude in a midline

A = (-4, 0)
B = (-2.6, 4.7)
C = (4, 0)
abc = polygon(A, B, C)
H = foot(B, A, C)
alt = segment(B, H) [color=teal]
r = mark_right(B, H, C) [color=teal]
D = midpoint(A, B)
E = midpoint(A, C)
s_1 = segment(D, E) [color=blue]
F = reflect(H, line(E, D))
s_2 = segment(H, F) [color=gray, dash=dashed]
O = circumcenter(A, B, C)
ω = circumcircle(A, B, C) [color=gray]
g = line(B, F) [color=purple]

claim O on g
