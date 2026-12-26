@version 2
@writeup "## IMO 1997 P2\n\nThe angle at $A$ is the smallest angle of triangle $ABC$. The points $B$ and $C$ divide the circumcircle of the triangle into two arcs. Let $U$ be an interior point of the arc between $B$ and $C$ which does not contain $A$. The perpendicular bisectors of $AB$ and $AC$ meet the line $AU$ at $V$ and $W$, respectively. The lines $BV$ and $CW$ meet at $T$. Show that\n\n$$AU=TB+TC.$$\n"
@title "IMO 1997 P2"
# Perpendicular bisectors meeting a variable chord

B = (-4, 0)
C = (4, 0)
A = (-3.6, 8.5)
abc = polygon(A, B, C)
w = circumcircle(A, B, C) [color=gray]
S = intersect(w, perp_bisector(B, C), opposite_side(A, line(B, C))) [hidden]
U = on(arc(B, S, C), 40, 13)
au = segment(A, U) [color=teal]
V = intersect(line(A, U), perp_bisector(A, B))
W = intersect(line(A, U), perp_bisector(A, C)) [label_angle=68, label_dist=16]
P = midpoint(A, B) [label=""]
Q = midpoint(A, C) [label=""]
b = segment(P, V) [color=gray, dash=dashed]
c = segment(Q, W) [color=gray, dash=dashed]
p = mark_right(V, P, A)
q = mark_right(W, Q, C)
bv = line(B, V) [color=blue]
cw = line(C, W) [color=blue]
T = intersect(bv, cw) [label_angle=204, label_dist=12]

claim TB + TC = AU
