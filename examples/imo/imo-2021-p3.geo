@version 2
@writeup "## IMO 2021 P3\n\nLet $D$ be an interior point of the acute triangle $ABC$ with $AB > AC$ so that $\\angle DAB = \\angle CAD$. The point $E$ on the segment $AC$ satisfies $\\angle ADE = \\angle BCD$, the point $F$ on the segment $AB$ satisfies $\\angle FDA = \\angle DBC$, and the point $X$ on the line $AC$ satisfies $CX = BX$. Let $O_1$ and $O_2$ be the circumcentres of the triangles $ADC$ and $EXD$, respectively.\n\nProve that the lines $BC$, $EF$, and $O_1O_2$ are concurrent.\n"
@title "IMO 2021 P3"
# Two circumcentres and a common point

A = (7/4, 6)
B = (-4, 0)
C = (4, 0)
abc = polygon(A, B, C)
D = on(segment(A, intersect(bisector(B, A, C), line(B, C))), 1/2)
ad = segment(A, D) [color=gray]
bd = segment(B, D) [color=gray]
cd = segment(C, D) [color=gray]
E on segment AC such that angle ADE = angle BCD, closest to A
F on segment AB such that angle FDA = angle DBC, closest to A
de = segment(D, E) [color=gray]
df = segment(D, F) [color=gray]
X = intersect(line(A, C), perp_bisector(B, C))
ax = segment(A, X) [color=gray]
O_1 = circumcenter(A, D, C)
O_2 = circumcenter(E, X, D)
b = line(B, C) [color=blue]
e = line(E, F) [color=teal]
o = line(O_1, O_2) [color=purple]
T = intersect(b, e) [color=purple]

claim BC, EF, O_1O_2 concurrent
