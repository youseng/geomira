@version 2
@writeup "## ISL 2009 G4\n\nGiven a cyclic quadrilateral $ABCD$, let the diagonals $AC$ and $BD$ meet at $E$ and the lines $AD$ and $BC$ meet at $F$. The midpoints of $AB$ and $CD$ are $G$ and $H$, respectively.\n\nShow that $EF$ is tangent at $E$ to the circle through the points $E$, $G$, and $H$.\n"
@title "ISL 2009 G4"
# Diagonal intersection and opposite midpoints

w = circle((0, 0), 5) [color=gray]
A = on(w, 213)
B = on(w, 340)
C = on(w, 40)
D = on(w, 95)
q = polygon(A, B, C, D)
E = intersect(line(A, C), line(B, D))
F = intersect(line(A, D), line(B, C))
s_1 = segment(A, C) [color=gray]
s_2 = segment(B, D) [color=gray]
s_3 = segment(D, F) [color=gray]
s_4 = segment(C, F) [color=gray]
G = midpoint(A, B)
H = midpoint(C, D)
u = circumcircle(E, G, H) [color=blue]
l = line(E, F) [color=teal]

claim tangent(EF, u)
