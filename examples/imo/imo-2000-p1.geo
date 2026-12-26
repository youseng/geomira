@version 2
@writeup "## IMO 2000 P1\n\n$AB$ is tangent to the circles $CAMN$ and $NMBD$. $M$ lies between $C$ and $D$ on the line $CD$, and $CD$ is parallel to $AB$. The chords $NA$ and $CM$ meet at $P$; the chords $NB$ and $MD$ meet at $Q$. The rays $CA$ and $DB$ meet at $E$. Prove that $PE = QE$.\n"
@title "IMO 2000 P1"
# A common tangent and a parallel through one intersection

A = (-4, 0)
B = (4, 0)
M = (-0.75, 2.5)
ab = line(A, B) [color=gray]
C = reflect(M, perp(A, ab))
D = reflect(M, perp(B, ab))
u = circumcircle(C, A, M) [color=blue]
v = circumcircle(M, B, D) [color=teal]
N = intersect(u, v, other(M))
cd = segment(C, D)
na = segment(N, A) [color=blue]
nb = segment(N, B) [color=teal]
P = intersect(na, cd)
Q = intersect(nb, cd)
E = intersect(ray(C, A), ray(D, B))
ce = segment(C, E) [color=gray]
de = segment(D, E) [color=gray]
pe = segment(P, E) [color=purple]
qe = segment(Q, E) [color=purple]

claim PE = QE
