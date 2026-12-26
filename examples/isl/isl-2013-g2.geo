@version 2
@writeup "## ISL 2013 G2\n\nLet $\\omega$ be the circumcircle of a triangle $ABC$. Denote by $M$ and $N$ the midpoints of the sides $AB$ and $AC$, respectively, and denote by $T$ the midpoint of the arc $BC$ of $\\omega$ not containing $A$. The circumcircles of the triangles $AMT$ and $ANT$ intersect the perpendicular bisectors of $AC$ and $AB$ at points $X$ and $Y$, respectively; assume that $X$ and $Y$ lie inside the triangle $ABC$. The lines $MN$ and $XY$ intersect at $K$.\n\nProve that $KA=KT$.\n"
@title "ISL 2013 G2"
# Two perpendicular bisectors and an arc midpoint

A = (-1.15, 6.5)
B = (-4, 0)
C = (4, 0)
abc = polygon(A, B, C)
ω = circumcircle(A, B, C) [color=gray, label="ω"]
M = midpoint(A, B)
N = midpoint(A, C)
T = intersect(perp_bisector(B, C), ω, opposite_side(A, line(B, C)))
u = circumcircle(A, M, T) [color=blue]
v = circumcircle(A, N, T) [color=teal]
x = perp_bisector(A, C) [color=blue, dash=dashed]
y = perp_bisector(A, B) [color=teal, dash=dashed]
# Follow the intersections toward T. N and M can cross their chords' midpoints.
X = intersect(x, u, near(T))
Y = intersect(y, v, near(T))
K = intersect(line(M, N), line(X, Y))
s_1 = segment(K, M) [color=gray]
s_2 = segment(K, N) [color=gray]
s_3 = segment(K, X) [color=gray]
s_4 = segment(K, Y) [color=gray]
s_5 = segment(K, A) [color=purple]
s_6 = segment(K, T) [color=purple]

claim KA = KT
