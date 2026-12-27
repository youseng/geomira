@version 2
@writeup "## IMO 1959 P5\n\nAn arbitrary point $M$ is selected in the interior of the segment $AB$. The squares $AMCD$ and $MBEF$ are constructed on the same side of $AB$, with the segments $AM$ and $MB$ as their respective bases. The circles circumscribed about these squares, with centers $P$ and $Q$, intersect at $M$ and also at another point $N$. Let $N'$ denote the point of intersection of the straight lines $AF$ and $BC$.\n\n(a) Prove that the points $N$ and $N'$ coincide.\n\n(b) Prove that the straight lines $MN$ pass through a fixed point $S$ independent of the choice of $M$.\n\n(c) Find the locus of the midpoints of the segments $PQ$ as $M$ varies between $A$ and $B$.\n"
@title "IMO 1959 P5"
# The circumcircles of two adjoining squares
# Vary M strictly inside the segment. Compare N with N′ in Objects, then follow line MN and the orange midpoint of PQ.

A = (-5, -2) [label_angle=185]
B = (5, -2) [label_angle=280]
ab = segment(A, B)
M = on(ab, 17/50) [label_angle=254, label_dist=17]
C = rotate(A, M, -90)
D = translate(A, M, C)
F = rotate(B, M, 90)
E = translate(B, M, F)
p_1 = polygon(A, M, C, D) [color=blue]
p_2 = polygon(M, B, E, F) [color=teal]
P = midpoint(A, C) [color=blue, label_angle=225]
Q = midpoint(M, E) [color=teal]
u = circle(P, M) [color=blue]
v = circle(Q, M) [color=teal]
N = other(u, v, M) [label_angle=120, label_dist=17]
af = line(A, F) [color=gray]
bc = line(B, C) [color=gray]
N' = intersect(af, bc) [hidden]
s = line(M, N) [color=purple]
pq = segment(P, Q) [color=gray, dash=dashed]
R = midpoint(P, Q) [label="", color=orange]

claim N = N'
