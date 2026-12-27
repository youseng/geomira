@version 2
@writeup "## ISL 2014 G7\n\nLet $ABC$ be a triangle with circumcircle $\\Omega$ and incentre $I$. Let the line passing through $I$ and perpendicular to $CI$ intersect the segment $BC$ and the arc $BC$ (not containing $A$) of $\\Omega$ at points $U$ and $V$, respectively. Let the line passing through $U$ and parallel to $AI$ intersect $AV$ at $X$, and let the line passing through $V$ and parallel to $AI$ intersect $AB$ at $Y$. Let $W$ and $Z$ be the midpoints of $AX$ and $BC$, respectively.\n\nProve that if the points $I$, $X$, and $Y$ are collinear, then the points $I$, $W$, and $Z$ are also collinear.\n"
@title "ISL 2014 G7"
# Moving boundary point
# Slide P strictly between the midpoint of BC and C and check the two incidences separately.

B = (-4, 0)
C = (4, 0)
# The premise is equivalent to BC + AC = 3 AB. Neither midpoint is used.
# Keep P strictly between the midpoint of BC and C.
P = on(segment(midpoint(B, C), C), 0.30901699437494745) [color=gray]
A = intersect(circle(B, P), circle(C, 3*dist(B, P) - dist(B, C)), orient(+))
abc = polygon(A, B, C)
Ω = circumcircle(A, B, C) [color=blue, label="Ω"]
I = incenter(A, B, C)
m = perp(I, line(C, I)) [color=gray]
U = intersect(m, segment(B, C))
V = intersect(m, Ω, opposite_side(A, line(B, C)))
X = intersect(parallel(U, line(A, I)), line(A, V))
Y = intersect(parallel(V, line(A, I)), line(A, B))
W = midpoint(A, X)
Z = midpoint(B, C)
s_1 = segment(A, I) [color=gray]
s_2 = segment(C, I) [color=gray]
s_3 = segment(A, V) [color=gray]
s_4 = segment(A, Y) [color=gray]
s_5 = segment(U, X) [color=teal]
s_6 = segment(V, Y) [color=teal]
u = line(X, Y) [color=purple]

claim I, X, Y collinear
claim I, W, Z collinear
