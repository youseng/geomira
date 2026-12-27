@version 2
@writeup "## ISL 2008 G2\n\nGiven trapezoid $ABCD$ with parallel sides $AB$ and $CD$, assume that there exist points $E$ on line $BC$ outside segment $BC$, and $F$ inside segment $AD$, such that $\\angle DAE=\\angle CBF$. Denote by $I$ the point of intersection of $CD$ and $EF$, and by $J$ the point of intersection of $AB$ and $EF$. Let $K$ be the midpoint of segment $EF$; assume it does not lie on line $AB$.\n\nProve that $I$ belongs to the circumcircle of $ABK$ if and only if $K$ belongs to the circumcircle of $CDJ$.\n"
@title "ISL 2008 G2"
# A transversal and two circles in a trapezoid
# Keep E outside BC, F inside AD and K off AB. Compare the two gaps in Objects. The lesson documents exceptions to the printed equivalence.

A = (-5, 0)
B = (4, 0)
D = (0, 6)
C = on(parallel(D, line(A, B)), 0.57)
q = polygon(A, B, C, D)
E = on(line(B, C), -1)
# Rotate from BC towards BA, including after reflection of the trapezoid.
σ = cos(angle(rotate(C, B, 90), B, A))/sin(angle(C, B, A))
F = intersect(segment(A, D), rotate(ray(B, C), B, σ*angle(D, A, E)))
I = intersect(line(C, D), line(E, F))
J = intersect(line(A, B), line(E, F))
K = midpoint(E, F)
s_1 = segment(A, E) [color=gray]
s_2 = segment(B, F) [color=gray]
s_3 = segment(E, B) [color=gray]
s_4 = segment(I, D) [color=gray]
l = line(E, F) [color=gray, dash=dashed]
u = circumcircle(A, B, K) [color=blue]
v = circumcircle(C, D, J) [color=teal]

firstGap = dist(I, center(u)) - radius(u)
secondGap = dist(K, center(v)) - radius(v)
