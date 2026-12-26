@version 2
@writeup "## IMO 2003 P4\n\n$ABCD$ is cyclic. The feet of the perpendicular from $D$ to the lines $AB$, $BC$, $CA$ are $P$, $Q$, $R$ respectively. Show that the angle bisectors of $ABC$ and $CDA$ meet on the line $AC$ iff $RP = RQ$.\n"
@title "IMO 2003 P4"
# Three perpendicular feet and two opposite angle bisectors

O = (0, 0) [hidden]
ω = circle(O, 5) [color=gray]
A = on(ω, 150)
B = on(ω, 200)
C = on(ω, 270)
T = intersect(tangent(A, ω), tangent(C, ω)) [hidden]
D_0 = intersect(line(B, T), ω, other(B)) [hidden]
# Vary δ to move D along the circle and compare the two conditions.
δ = param(-25, 25, 0)
D = rotate(D_0, O, δ)
q = polygon(A, B, C, D)
ac = segment(A, C) [color=gray]
P = foot(D, A, B)
Q = foot(D, B, C)
R = foot(D, C, A)
ap = segment(A, P) [color=gray, dash=dashed]
dp = segment(D, P) [color=gray]
dq = segment(D, Q) [color=gray]
dr = segment(D, R) [color=gray]
p = mark_right(D, P, A)
r = mark_right(D, R, A)
s = mark_right(D, Q, B)
pq = segment(P, Q) [color=teal]
X = intersect(bisector(A, B, C), bisector(C, D, A))
bx = segment(B, X) [color=blue]
dx = segment(D, X) [color=blue]
