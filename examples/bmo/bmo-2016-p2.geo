@version 2
@writeup "## BMO 2016 P2\n\nLet $ABCD$ be a cyclic quadrilateral with $AB<CD$. The diagonals intersect at the point $F$ and lines $AD$ and $BC$ intersect at the point $E$. Let $K$ and $L$ be the orthogonal projections of $F$ onto lines $AD$ and $BC$ respectively, and let $M, S$ and $T$ be the midpoints of $EF, CF$ and $DF$ respectively. Prove that the second intersection point of the circumcircles of triangles $MKT$ and $MLS$ lies on the segment $CD$.\n"
@title "BMO 2016 P2"
# Projections from the crossing of the diagonals

O = (0, 0) [hidden]
ω = circle(O, 5) [hidden]
A = on(ω, 18)
B = on(ω, 77)
C = on(ω, 107) [label_angle=45]
D = on(ω, 349)
q = polygon(A, B, C, D)
a = segment(A, C)
b = segment(B, D)
F = intersect(a, b)
E = intersect(line(A, D), line(B, C))
x = segment(A, E) [color=gray]
y = segment(B, E) [color=gray]
K = foot(F, A, D)
L = foot(F, B, C)
g = segment(F, K) [color=purple]
h = segment(F, L) [color=purple]
m = segment(E, F) [color=gray, dash=dashed]
M = midpoint(E, F) [label_angle=300, label_dist=11]
S = midpoint(C, F)
T = midpoint(D, F)
u = circumcircle(M, K, T) [color=blue]
v = circumcircle(M, L, S) [color=teal]
P = intersect(u, v, other(M)) [hidden]

claim CPD collinear
claim on(P, segment(C, D))
