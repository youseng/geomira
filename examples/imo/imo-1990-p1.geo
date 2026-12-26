@version 2
@writeup "## IMO 1990 P1\n\nChords $AB$ and $CD$ of a circle intersect at a point $E$ inside the circle. Let $M$ be an interior point of the segment $EB$. The tangent line at $E$ to the circle through $D$, $E$, and $M$ intersects the lines $BC$ and $AC$ at $F$ and $G$, respectively. If\n\n$$\\frac{AM}{AB}=t,$$\n\nfind\n\n$$\\frac{EG}{EF}$$\n\nin terms of $t$.\n"
@title "IMO 1990 P1"
# A tangent at the crossing of two chords

O = (0, 0) [hidden]
w = circle(O, 4) [color=gray]
A = on(w, 155)
B = on(w, 0)
C = on(w, 105)
D = on(w, 235)
ab = segment(A, B)
cd = segment(C, D)
E = intersect(ab, cd)
M = on(segment(E, B), 2/3)
t = dist(A, M) / dist(A, B)
v = circumcircle(D, E, M) [color=teal]
l = tangent(E, v) [color=blue]
bc = line(B, C)
ac = line(A, C)
F = intersect(l, bc)
G = intersect(l, ac)
