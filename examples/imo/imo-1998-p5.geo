@version 2
@writeup "## IMO 1998 P5\n\nLet $I$ be the incenter of triangle $ABC$. Let the incircle of $ABC$ touch the sides $BC$, $CA$, and $AB$ at $K$, $L$, and $M$, respectively. The line through $B$ parallel to $MK$ meets the lines $LM$ and $LK$ at $R$ and $S$, respectively. Prove that angle $RIS$ is acute.\n"
@title "IMO 1998 P5"
# A parallel through a vertex and two incircle chords

B = (-4, 0)
C = (4, 0)
A = (-1, 6)
abc = polygon(A, B, C)
I = incenter(A, B, C)
w = incircle(A, B, C) [color=teal]
K = foot(I, line(B, C))
L = foot(I, line(C, A)) [label_angle=100, label_dist=15]
M = foot(I, line(A, B))
mk = segment(M, K) [color=blue]
b = parallel(B, mk) [color=blue]
lm = line(L, M) [color=gray]
lk = line(L, K) [color=gray]
R = intersect(b, lm)
S = intersect(b, lk)
ir = segment(I, R) [color=purple]
is = segment(I, S) [color=purple]
a = mark_angle(R, I, S) [color=purple]
