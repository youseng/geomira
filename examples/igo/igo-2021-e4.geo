@version 2
@writeup "## IGO 2021 Elementary P4\n\nIn isosceles trapezoid $ABCD$ ($AB \\parallel CD$) points $E$ and $F$ lie on the segment $CD$ in such a way that $D, E, F$ and $C$ are in that order and $DE = CF$. Let $X$ and $Y$ be the reflection of $E$ and $C$ with respect to $AD$ and $AF$. Prove that circumcircles of triangles $ADF$ and $BXY$ are concentric.\n"
@title "IGO 2021 Elementary P4"
# Two reflections in an isosceles trapezoid

D = (-4, 0)
C = (4, 0)
A = (-0.8, 4.4)
m = perp_bisector(C, D) [hidden]
B = reflect(A, m)
quad = polygon(A, B, C, D)
E = on(segment(D, C), 31/80)
F = reflect(E, m) [label_angle=335, label_dist=13]
af = segment(A, F)
X = reflect(E, line(A, D))
Y = reflect(C, af)
fy = segment(F, midpoint(C, Y)) [color=gray]
ex = segment(E, X) [color=gray, dash=dashed]
cy = segment(C, Y) [color=gray, dash=dashed]
u = circumcircle(A, D, F) [color=teal]
v = circumcircle(B, X, Y) [color=blue]
O = center(u)
j = mark_segment(D, E)
k = mark_segment(F, C)

claim center(u) = center(v)
