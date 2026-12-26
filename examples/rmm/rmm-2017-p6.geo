@version 2
@writeup "## RMM 2017 P6\n\nLet $ABCD$ be any convex quadrilateral and let $P, Q, R, S$ be points on the segments $AB, BC, CD$, and $DA$, respectively. It is given that the segments $PR$ and $QS$ dissect $ABCD$ into four quadrilaterals, each of which has perpendicular diagonals. Show that the points $P, Q, R, S$ are concyclic.\n"
@title "RMM 2017 P6"
# Four quadrilaterals with perpendicular diagonals

P = (4, 1)
Q = (-1, 4)
R = (-4, -2)
X = on(segment(P, R), 7/16) [label_angle=220, label_dist=13]
k = -dist(P, X) * dist(R, X) / (dist(Q, X) * dist(Q, X))
S = homothety(Q, X, k)
s_1 = segment(P, R)
s_2 = segment(Q, S)
H = rotate(translate(X, P, S), X, 90) [hidden]
A = on(line(X, H), 5/4)
B = intersect(line(A, P), perp(X, line(P, Q)))
C = intersect(line(B, Q), perp(X, line(Q, R)))
D = intersect(line(C, R), perp(X, line(R, S)))
q = polygon(A, B, C, D)
d_1 = segment(A, X) [color=teal, dash=dashed]
d_2 = segment(B, X) [color=teal, dash=dashed]
d_3 = segment(C, X) [color=teal, dash=dashed]
d_4 = segment(D, X) [color=teal, dash=dashed]
v = polygon(P, Q, R, S) [color=blue, dash=dashed]

claim PQRS cyclic
