@version 2
@writeup "## IGO 2020 Elementary P4\n\nLet $P$ be an arbitrary point in the interior of triangle $ABC$. Lines $\\overline{BP}$ and $\\overline{CP}$ intersect $\\overline{AC}$ and $\\overline{AB}$ at $E$ and $F$, respectively. Let $K$ and $L$ be the midpoints of the segments $BF$ and $CE$, respectively. Let the lines through $L$ and $K$ parallel to $\\overline{CF}$ and $\\overline{BE}$ intersect $\\overline{BC}$ at $S$ and $T$, respectively; moreover, denote by $M$ and $N$ the reflection of $S$ and $T$ over the points $L$ and $K$, respectively. Prove that as $P$ moves in the interior of triangle $\\triangle ABC$, line $\\overline{MN}$ passes through a fixed point.\n"
@title "IGO 2020 Elementary P4"
# Parallel lines through two midpoints
# Keep P inside ABC and off the median through A so M and N define a line.

A = (-1.5, 6)
B = (-4, 0)
C = (4, 0)
P = (-1.2, 2.6) [label_angle=255, label_dist=12]
abc = polygon(A, B, C)
E = intersect(line(B, P), segment(A, C))
F = intersect(line(C, P), segment(A, B))
be = segment(B, E) [color=blue]
cf = segment(C, F) [color=teal]
K = midpoint(B, F)
L = midpoint(C, E)
S = intersect(line(B, C), parallel(L, line(C, F)))
T = intersect(line(B, C), parallel(K, line(B, E)))
M = reflect(S, L)
N = reflect(T, K) [label_angle=165]
sm = segment(S, M) [color=teal]
tn = segment(T, N) [color=blue]
cs = segment(C, S) [color=gray]
bt = segment(B, T) [color=gray]
mn = line(M, N) [color=purple]
