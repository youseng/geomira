@version 2
@writeup "## USAMO 2018 P5\n\nIn convex cyclic quadrilateral $ABCD$, we know that lines $AC$ and $BD$ intersect at $E$, lines $AB$ and $CD$ intersect at $F$, and lines $BC$ and $DA$ intersect at $G$. Suppose that the circumcircle of $\\triangle ABE$ intersects line $CB$ at $B$ and $P$, and the circumcircle of $\\triangle ADE$ intersects line $CD$ at $D$ and $Q$, where $C,B,P,G$ and $C,Q,D,F$ are collinear in that order. Prove that if lines $FP$ and $GQ$ intersect at $M$, then $\\angle MAC = 90^\\circ$.\n"
@title "USAMO 2018 P5"
# Three intersections of opposite sides and diagonals
# Source: https://artofproblemsolving.com/community/c5h1630185p10232392

w = circle((0, 0), 4) [color=gray]
A = on(w, 26) [label_angle=10, label_dist=11]
B = on(w, 83)
C = on(w, 181)
D = on(w, 331)
q = polygon(A, B, C, D)
ac = segment(A, C) [color=gray]
bd = segment(B, D) [color=gray]
E = intersect(ac, bd)
F = intersect(line(A, B), line(C, D))
G = intersect(line(B, C), line(D, A))
af = segment(A, F) [color=gray]
df = segment(D, F) [color=gray]
ag = segment(A, G) [color=gray]
bg = segment(B, G) [color=gray]
u = circumcircle(A, B, E) [color=blue]
v = circumcircle(A, D, E) [color=teal]
P = intersect(u, line(C, B), other(B))
Q = intersect(v, line(C, D), other(D))
fp = segment(F, P) [color=purple]
gq = segment(G, Q) [color=purple]
M = intersect(fp, gq) [label_angle=195]
ma = segment(M, A)

claim ∠MAC = 90
