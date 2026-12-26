@version 2
@writeup "## USA TST 2015 P6\n\nLet $ABC$ be a non-equilateral triangle and let $M_a, M_b, M_c$ be the midpoints of the sides $BC, CA, AB$, respectively. Let $S$ be a point lying on the Euler line. Denote by $X, Y, Z$ the second intersections of $M_aS, M_bS, M_cS$ with the nine-point circle. Prove that $AX, BY, CZ$ are concurrent.\n"
@title "USA TST 2015 P6"
# A moving point on the Euler line and the nine-point circle
# Source: https://web.evanchen.cc/exams/IMO-2015-TST.pdf

A = (-1.75, 5)
B = (-4, 0)
C = (4, 0)
abc = polygon(A, B, C)
M_a = midpoint(B, C)
M_b = midpoint(C, A)
M_c = midpoint(A, B)
O = circumcenter(A, B, C) [hidden]
H = orthocenter(A, B, C) [hidden]
e = line(O, H) [color=gray, dash=dashed]
S = on(e, 4/25)
w = circumcircle(M_a, M_b, M_c) [color=blue]
X = intersect(line(M_a, S), w, other(M_a))
Y = intersect(line(M_b, S), w, other(M_b))
Z = intersect(line(M_c, S), w, other(M_c))
a = segment(M_a, X) [color=teal]
b = segment(M_b, Y) [color=teal]
c = segment(M_c, Z) [color=teal]
ax = line(A, X) [color=purple]
by = line(B, Y) [color=purple]
cz = line(C, Z) [color=purple]
P = intersect(ax, by) [label=""]

claim AX, BY, CZ concurrent
