@version 2
@writeup "## ISL 2015 G4\n\nLet $ABC$ be an acute triangle, and let $M$ be the midpoint of $AC$. A circle $\\omega$ passing through $B$ and $M$ meets the sides $AB$ and $BC$ again at $P$ and $Q$, respectively. Let $T$ be the point such that the quadrilateral $BPTQ$ is a parallelogram. Suppose that $T$ lies on the circumcircle of the triangle $ABC$.\n\nDetermine all possible values of $BT/BM$.\n"
@title "ISL 2015 G4"
# A parallelogram with a vertex on the circumcircle

A = (-4, 0)
C = (4, 0)
B = (1, 6)
abc = polygon(A, B, C)
M = midpoint(A, C)
g = circumcircle(A, B, C) [color=gray]
# The circle centre is placed numerically. Dragging may change the conditions.
# Move V such that VB = VM and T on g
V = (1.0534519906778694, 2.9077580015536886)
ω = circle(V, B) [color=blue, label="ω"]
P = intersect(line(A, B), ω, other(B))
Q = intersect(line(B, C), ω, other(B))
T = translate(P, B, Q)
q = polygon(B, P, T, Q) [color=teal]
s_1 = segment(B, T) [color=purple]
s_2 = segment(B, M) [color=purple]
