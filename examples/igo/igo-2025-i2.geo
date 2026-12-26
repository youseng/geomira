@version 2
@writeup "## IGO 2025 Intermediate P2\n\nA square $ABCD$ is given. Point $E$ is the midpoint of side $BC$ and $F$ lies on the side $AB$ such that $DE \\perp EF$. Point $G$ lies inside the square such that $GF=EF$ and $GF \\perp EF$. Lines $AC,DE$ intersect at point $X$. Prove that the points $G,B,E,X$ lie on a circle.\n"
@title "IGO 2025 Intermediate P2"
# A right isosceles triangle inside a square

A = (-4, 4)
B = (4, 4)
C = rotate(A, B, 90)
D = translate(A, B, C)
square = polygon(A, B, C, D)
E = midpoint(B, C) [label_angle=0]
F = intersect(segment(A, B), perp(E, line(D, E)))
G = rotate(E, F, -90)
ac = segment(A, C) [color=gray]
de = segment(D, E) [color=teal]
X = intersect(ac, de)
ef = segment(E, F) [color=blue]
gf = segment(G, F) [color=blue]
r = mark_right(D, E, F)
s = mark_right(G, F, E)
u = mark_segment(E, F)
v = mark_segment(G, F)

claim GBEX cyclic
