@version 2
@writeup "## IMO 2021 P3\n\nIn an acute triangle $ABC$ with $AB>AC$, choose an interior point $D$ satisfying $\\angle DAB=\\angle CAD$.\n\nTake $E$ on the segment $AC$ so that $\\angle ADE=\\angle BCD$, and $F$ on the segment $AB$ so that $\\angle FDA=\\angle DBC$. On the entire line $AC$, choose $X$ with $CX=BX$.\n\nWrite $O_1$ for the circumcentre of $ADC$ and $O_2$ for that of $EXD$.\n\nShow that the three lines $BC$, $EF$ and $O_1O_2$ have a common point.\n"
@title "IMO 2021 P3"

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

claim BC, EF, O_1O_2 concurrent
