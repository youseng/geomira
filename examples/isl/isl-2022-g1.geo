@version 2
@writeup "## ISL 2022 G1\n\nLet $ABCDE$ be a convex pentagon such that $BC=DE$. Assume there is a point $T$ inside $ABCDE$ with $TB=TD$, $TC=TE$ and $\\angle TBA=\\angle AET$. Let lines $CD$ and $CT$ intersect line $AB$ at points $P$ and $Q$, respectively, and let lines $CD$ and $DT$ intersect line $AE$ at points $R$ and $S$, respectively. Assume that points $P,B,A,Q$ and $R,E,A,S$ respectively, are collinear and occur on their lines in this order.\n\nProve that the points $P$, $S$, $Q$, $R$ are concyclic.\n"
@title "ISL 2022 G1"
# A pentagon with two pairs of equal distances

T = (0, 0)
B = (-3, 1)
C = (-2, -3)
D = on(circle(T, B), 306)
E = intersect(circle(T, C), circle(D, dist(B, C)), opposite_side(C, line(T, D)))
α = param(15, 85, 60)
b = rotate(line(B, T), B, α) [color=gray]
e = rotate(line(E, T), E, -α) [color=gray]
A = intersect(b, e)
p = polygon(A, B, C, D, E)
tb = segment(T, B) [color=teal]
te = segment(T, E) [color=teal]
c = line(C, D) [color=gray]
u = line(C, T) [color=blue]
v = line(D, T) [color=blue]
P = intersect(b, c) [label_angle=90]
Q = intersect(b, u) [label_angle=0, label_dist=10]
R = intersect(e, c)
S = intersect(e, v) [label_angle=90]

claim PSQR cyclic
