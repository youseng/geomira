@version 2
@writeup "## IGO 2022 Elementary P2\n\nAn isosceles trapezoid $ABCD$ $(AB \\parallel CD)$ is given. Points $E$ and $F$ lie on the sides $BC$ and $AD$, and the points $M$ and $N$ lie on the segment $EF$ such that $DF = BE$ and $FM = NE$. Let $K$ and $L$ be the foot of perpendicular lines from $M$ and $N$ to $AB$ and $CD$, respectively. Prove that $EKFL$ is a parallelogram.\n"
@title "IGO 2022 Elementary P2"
# Four vertices from a transversal of an isosceles trapezoid

D = (-4, 0) [label_angle=225]
C = (4, 0)
A = (-2.2, 4.9)
B = reflect(A, perp_bisector(D, C))
trap = polygon(A, B, C, D)
E = on(segment(B, C), 3/10) [label_angle=20, label_dist=15]
F = divide(D, A, dist(B, E) / dist(A, D))
ef = segment(E, F) [color=teal]
M = on(segment(F, E), 2/5)
N = reflect(M, midpoint(E, F))
K = foot(M, line(A, B)) [label_angle=110]
L = foot(N, line(C, D))
mk = segment(M, K) [color=gray]
nl = segment(N, L) [color=gray]
u = mark_right(A, K, M)
v = mark_right(D, L, N)
a = mark_segment(D, F)
b = mark_segment(B, E)
f = mark_segment(F, M, 2) [color=teal]
g = mark_segment(N, E, 2) [color=teal]
quad = polygon(E, K, F, L) [color=blue]

claim parallel(line(E, K), line(F, L))
claim parallel(line(K, F), line(L, E))
