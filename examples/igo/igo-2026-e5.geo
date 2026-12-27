@version 2
@writeup "## IGO 2026 Elementary P5\n\nLet $ABCD$ be a square whose diagonals intersect at $O$. Points $E$ and $F$ are chosen strictly inside the segments $OA$ and $OB$, respectively (so $E \\ne O, A$ and $F \\ne O, B$). Let $K$ and $L$ be the orthocenters of triangles $EBD$ and $FAC$, respectively.\n\nLet $P$ be the intersection of $CF$ and $DE$, and let $M$ and $N$ be the intersections of $PD$ and $PC$ with $AB$, respectively. Assume that $M \\ne N$, and let $Q$ be the intersection of $KM$ and $LN$. Prove that the line $PQ$ bisects the segment $MN$.\n"
@title "IGO 2026 Elementary P5"
# Two orthocenters on the diagonals of a square
# PD and PC are lines. Move E and F inside OA and OB. Try OE/OA = 1/5 and OF/OB = 1/4. Exclude M = N.

A = (-4, 4)
B = (4, 4) [label_angle=315]
C = rotate(A, B, 90)
D = rotate(B, A, -90)
q = polygon(A, B, C, D)
a = segment(A, C) [color=gray]
b = segment(B, D) [color=gray]
O = intersect(a, b)
E = on(segment(O, A), 2/5)
F = on(segment(O, B), 3/4)
K = orthocenter(E, B, D)
L = orthocenter(F, A, C)
k = segment(K, A) [color=gray, dash=dashed]
l = segment(L, B) [color=gray, dash=dashed]
P = intersect(line(C, F), line(D, E))
c = segment(C, P) [color=blue]
d = segment(D, P) [color=blue]
M = intersect(line(D, P), line(A, B)) [label_angle=25, label_dist=12]
N = intersect(line(C, P), line(A, B))
c2 = segment(P, N) [color=blue]
d2 = segment(P, M) [color=blue]
Q = intersect(line(K, M), line(L, N))
m = segment(K, Q) [color=teal]
n = segment(L, Q) [color=teal]
m2 = segment(Q, M) [color=teal]
n2 = segment(Q, N) [color=teal]
p = segment(P, Q) [color=purple]
X = intersect(line(P, Q), line(M, N)) [hidden]

claim X = midpoint(M, N)
