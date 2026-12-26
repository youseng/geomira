@version 2
@writeup "## IGO 2024 Elementary P5\n\nPoints $Y,Z$ lie on the smaller arc $BC$ of the circumcircle of an acute triangle $\\bigtriangleup ABC$ ($Y$ lies on the smaller arc $BZ$). Let $X$ be a point such that the triangles $\\bigtriangleup ABC,\\bigtriangleup XYZ$ are similar (in this exact order) with $A,X$ lying on the same side of $YZ$. Lines $XY,XZ$ intersect sides $AB,AC$ at points $E,F$ respectively. Let $K$ be the intersection of lines $BY,CZ$. Prove that one of the intersections of the circumcircles of triangles $\\bigtriangleup AEF,\\bigtriangleup KBC$ lie on the line $KX$.\n"
@title "IGO 2024 Elementary P5"
# Similar triangles and two secants of a circumcircle

O = (0, 0) [hidden]
ω = circle(O, 5) [color=gray]
A = on(ω, 124)
B = on(ω, 221)
C = on(ω, 27)
abc = polygon(A, B, C)
Y = on(ω, 244)
Z = on(ω, 291)
X = spiral(A, B, C, Y, Z)
xyz = polygon(X, Y, Z) [color=blue]
# The intersections with the lines of the sides lie on their extensions.
E = intersect(line(X, Y), line(A, B))
F = intersect(line(X, Z), line(A, C))
be = segment(B, E) [color=gray, dash=dashed]
af = segment(A, F) [color=gray, dash=dashed]
ey = segment(E, Y) [color=blue]
fx = segment(F, X) [color=blue]
K = intersect(line(B, Y), line(C, Z))
bk = segment(B, K) [color=gray]
ck = segment(C, K) [color=gray]
u = circumcircle(A, E, F) [color=teal]
v = circumcircle(K, B, C) [color=purple]
kx = line(K, X) [color=blue, dash=dashed]

claim on(intersect(kx, v, other(K)), u)
