@version 2
@writeup "## ISL 2021 G7\n\nA point $D$ is chosen inside an acute-angled triangle $ABC$ with $AB>AC$ so that $\\angle BAD=\\angle DAC$. A point $E$ is constructed on the segment $AC$ so that $\\angle ADE=\\angle DCB$. Similarly, a point $F$ is constructed on the segment $AB$ so that $\\angle ADF=\\angle DBC$. A point $X$ is chosen on the line $AC$ so that $CX=BX$. Let $O_1$ and $O_2$ be the circumcentres of the triangles $ADC$ and $DXE$.\n\nProve that the lines $BC$, $EF$, and $O_1O_2$ are concurrent.\n"
@title "ISL 2021 G7"
# Two circumcentres and an internal bisector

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
