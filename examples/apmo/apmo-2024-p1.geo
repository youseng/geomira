@version 2
@writeup "## APMO 2024 P1\n\nLet $ABC$ be an acute triangle. Let $D$ be a point on side $AB$ and $E$ be a point on side $AC$ such that lines $BC$ and $DE$ are parallel. Let $X$ be an interior point of $BCED$. Suppose rays $DX$ and $EX$ meet side $BC$ at points $P$ and $Q$, respectively such that both $P$ and $Q$ lie between $B$ and $C$. Suppose that the circumcircles of triangles $BQX$ and $CPX$ intersect at a point $Y \\neq X$. Prove that points $A, X$, and $Y$ are collinear.\n"
@title "APMO 2024 P1"
# Two rays across a trapezoid

A = (-1, 6)
B = (-4, 0)
C = (4, 0)
abc = polygon(A, B, C)
D = on(segment(A, B), 2/5)
E = intersect(parallel(D, line(B, C)), segment(A, C))
s_1 = segment(D, E)
X = (1/5, 7/5)
P = intersect(ray(D, X), segment(B, C))
Q = intersect(ray(E, X), segment(B, C))
s_2 = segment(D, P) [color=gray]
s_3 = segment(E, Q) [color=gray]
u = circumcircle(B, Q, X) [color=teal]
v = circumcircle(C, P, X) [color=blue]
Y = intersect(u, v, other(X))
g = line(A, X) [color=purple]

claim A, X, Y collinear
