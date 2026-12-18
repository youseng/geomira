@version 2
@writeup "## ISL 2007 G8\n\nPoint $P$ lies on side $AB$ of a convex quadrilateral $ABCD$. Let $\\omega$ be the incircle of triangle $CPD$, and let $I$ be its incenter. Suppose that $\\omega$ is tangent to the incircles of triangles $APD$ and $BPC$ at points $K$ and $L$, respectively. Let lines $AC$ and $BD$ meet at $E$, and let lines $AK$ and $BL$ meet at $F$.\n\nProve that points $E$, $I$, and $F$ are collinear.\n"
@title "ISL 2007 G8"
# Three incircles meeting on two sides of a triangle

P = (0, 0)
D = (-2.5, 5.5)
C = (3, 2)
U = (-1, 0) [hidden]
V = reflect(U, P) [hidden]
ω = incircle(C, P, D) [color=blue, label="ω"]
I = incenter(C, P, D)
K = foot(I, P, D)
L = foot(I, P, C)
X = intersect(perp(K, line(P, D)), bisector(D, P, U)) [hidden]
Y = intersect(perp(L, line(P, C)), bisector(C, P, V)) [hidden]
u = circle(X, K) [color=teal]
v = circle(Y, L) [color=teal]
A = intersect(line(P, U), reflect(line(D, P), line(D, X)))
B = intersect(line(P, V), reflect(line(C, P), line(C, Y)))
q = polygon(A, B, C, D)
s_1 = segment(P, D) [color=gray]
s_2 = segment(P, C) [color=gray]
E = intersect(line(A, C), line(B, D))
F = intersect(line(A, K), line(B, L))
s_3 = segment(A, C) [color=gray, dash=dashed]
s_4 = segment(B, D) [color=gray, dash=dashed]
l = line(A, K) [color=purple]
m = line(B, L) [color=purple]

claim E, I, F collinear
