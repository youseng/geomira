@version 2
@writeup "## ISL 2016 G6\n\nLet $ABCD$ be a convex quadrilateral with $\\angle ABC=\\angle ADC<90^\\circ$. The internal angle bisectors of $\\angle ABC$ and $\\angle ADC$ meet $AC$ at $E$ and $F$ respectively, and meet each other at point $P$. Let $M$ be the midpoint of $AC$ and let $\\omega$ be the circumcircle of triangle $BPD$. Segments $BM$ and $DM$ intersect $\\omega$ again at $X$ and $Y$ respectively. Denote by $Q$ the intersection point of lines $XE$ and $YF$.\n\nProve that $PQ\\perp AC$.\n"
@title "ISL 2016 G6"
# Two equal opposite angles and their bisectors

A = (-4, 0)
C = (4, 0)
B = (-2.5, 4)
w = reflect(circumcircle(A, B, C), line(A, C)) [hidden]
D = on(w, -160)
q = polygon(A, B, C, D)
b = bisector(A, B, C) [color=teal]
d = bisector(A, D, C) [color=blue]
E = intersect(b, line(A, C))
F = intersect(d, line(A, C))
P = intersect(b, d)
M = midpoint(A, C)
s_1 = segment(A, C) [color=gray]
s_2 = segment(B, M) [color=gray]
s_3 = segment(D, M) [color=gray]
ω = circumcircle(B, P, D) [color=gray, label="ω"]
X = intersect(line(B, M), ω, other(B))
Y = intersect(line(D, M), ω, other(D))
x = line(X, E) [color=teal]
y = line(Y, F) [color=blue]
Q = intersect(x, y)
s_4 = segment(P, Q) [color=purple]

claim PQ ⟂ AC
