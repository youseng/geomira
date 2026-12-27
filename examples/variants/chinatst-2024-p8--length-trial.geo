@version 2
@writeup "## China TST 2024 P8\n\nIn triangle $ABC$ with circumcircle $\\odot O$, the tangents to $\\odot O$ at $B,C$ meet at $X$, and the tangents at $A,B$ meet at $Y$. $AX$ meets $BC$ at $D$ and $CY$ meets $AB$ at $F$. Ray $DF$ meets the arc $AB$ of the circumcircle at $P$. Points $Q,R$ on the segments $AB,AC$ are such that $P,Q,R$ are collinear and $QR\\parallel BO$. If $PQ^2=PR\\cdot QR$, find $\\angle ACB$.\n"
@title "China TST 2024 P8"
# Variable circumcenter
# Drag O on the perpendicular bisector and check the angle when gap is zero and Q,R lie on the sides.
# Source: https://pythagoras.eisatopon.gr/p/cnt.2024.3.8

A = (5, 0)
B = (0, 5)
O = on(perp_bisector(A, B), 1/2)
ω = circle(O, A) [color=blue]
C = on(ω, 206)
abc = polygon(A, B, C)
X = intersect(tangent(B, ω), tangent(C, ω))
Y = intersect(tangent(A, ω), tangent(B, ω))
cx = segment(C, X)
xy = segment(X, Y)
ay = segment(A, Y)
ax = line(A, X) [color=teal]
cy = line(C, Y) [color=teal]
D = intersect(ax, line(B, C)) [color=teal]
F = intersect(cy, line(A, B)) [color=teal]
P = intersect(ray(D, F), ω, near(F)) [color=purple]
dp = segment(D, P) [color=teal]
bo = segment(B, O) [color=purple, dash=dashed]
g = parallel(P, line(B, O)) [hidden]
Q = intersect(g, segment(A, B)) [color=purple, label_angle=175]
R = intersect(g, segment(A, C)) [color=purple, label_angle=258]
pr = segment(P, R) [color=purple, width=2]
α = mark_angle(A, C, B) [color=teal]
gap = dist(P, Q)*dist(P, Q)-dist(P, R)*dist(Q, R)
