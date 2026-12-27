@version 2
@writeup "## IMO 2003 P4\n\n$ABCD$ is cyclic. The feet of the perpendicular from $D$ to the lines $AB$, $BC$, $CA$ are $P$, $Q$, $R$ respectively. Show that the angle bisectors of $ABC$ and $CDA$ meet on the line $AC$ iff $RP = RQ$.\n"
@title "IMO 2003 P4"
# Three perpendicular feet and two opposite angle bisectors
# Drag D on the open arc CA away from B and compare X with the second bisector’s cut on AC.

O = (0, 0) [hidden]
ω = circle(O, 5) [color=gray]
A = on(ω, 150)
B = on(ω, 200)
C = on(ω, 270)
S = reflect(arc_midpoint(ω, C, A, B), O) [hidden]
D = on(arc(C, S, A), 59.41296180584375)
q = polygon(A, B, C, D)
ac = segment(A, C) [color=gray]
P = foot(D, A, B)
Q = foot(D, B, C)
R = foot(D, C, A)
# At P = A the extension disappears into the existing side AB.
ap = otherwise(segment(A, P), segment(A, B)) [color=gray, dash=dashed]
dp = segment(D, P) [color=gray]
dq = segment(D, Q) [color=gray]
dr = segment(D, R) [color=gray]
p = mark_right(D, P, translate(P, B, A))
r = mark_right(D, R, translate(R, C, A))
s = mark_right(D, Q, translate(Q, C, B))
pq = segment(P, Q) [color=teal]
# The bisectors meet on AC exactly when their two cuts X and Y agree.
# This remains meaningful for coincident bisectors, including a square.
X = intersect(bisector(A, B, C), ac)
Y = intersect(bisector(C, D, A), ac) [hidden]
bx = segment(B, X) [color=blue]
dx = segment(D, Y) [color=blue]
