@version 2
@writeup "## IGO 2022 Intermediate P5\n\nLet $ABCD$ be a quadrilateral inscribed in a circle $\\omega$ with center $O$. Let $P$ be the intersection of two diagonals $AC$ and $BD$. Let $Q$ be a point lying on the segment $OP$. Let $E$ and $F$ be the orthogonal projections of $Q$ on the lines $AD$ and $BC$, respectively. The points $M$ and $N$ lie on the circumcircle of triangle $QEF$ such that $QM \\parallel AC$ and $QN \\parallel BD$. Prove that the two lines $ME$ and $NF$ meet on the perpendicular bisector of segment $CD$.\n"
@title "IGO 2022 Intermediate P5"
# Two projections and chords parallel to the diagonals

O = (0, 0)
ω = circle(O, 4) [color=blue, label="ω"]
A = on(ω, 155)
B = on(ω, 210)
C = on(ω, 275)
D = on(ω, 65)
quad = polygon(A, B, C, D)
ac = segment(A, C) [color=gray]
bd = segment(B, D) [color=gray]
P = intersect(ac, bd)
op = segment(O, P)
Q = on(op, 12/25)
E = foot(Q, line(A, D))
F = foot(Q, line(B, C))
qe = segment(Q, E) [color=gray]
qf = segment(Q, F) [color=gray]
e = mark_right(Q, E, D)
f = mark_right(Q, F, C)
u = circumcircle(Q, E, F) [color=teal]
M = intersect(u, parallel(Q, ac), other(Q))
N = intersect(u, parallel(Q, bd), other(Q))
qm = segment(Q, M) [color=teal]
qn = segment(Q, N) [color=teal]
me = line(M, E) [color=purple]
nf = line(N, F) [color=purple]
# The direct similarity from AB to EF gives a candidate even when ME and NF coincide.
T = spiral(O, A, B, E, F)
l = perp_bisector(C, D) [color=gray, dash=dashed]

claim on(T, me)
claim on(T, nf)
claim on(T, l)
