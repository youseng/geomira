@version 2
@writeup "## IMO 1988 P1\n\nConsider two coplanar circles of radii $R$ and $r$ ($R>r$) with the same center. Let $P$ be a fixed point on the smaller circle and $B$ a variable point on the larger circle. The line $BP$ meets the larger circle again at $C$. The perpendicular $l$ to $BP$ at $P$ meets the smaller circle again at $A$. (If $l$ is tangent to the circle at $P$ then $A=P$.)\n\n(i) Find the set of values of $BC^2+CA^2+AB^2$.\n\n(ii) Find the locus of the midpoint of $BC$.\n"
@title "IMO 1988 P1"
# A variable chord through a fixed point on a concentric circle
# Keep O, P and the ratio 0 < k < 1 fixed during a sweep of B.

O = (0, 0)
# Fix O, P and 0 < k < 1 during a sweep of B. The radii ratio is k.
P = (2.4148145657226707, 0.6470476127563018)
k = param(0, 1, 5/8)
v = circle(O, P) [color=teal]
u = circle(O, dist(O,P)/k) [color=blue]
B = on(u, 120)
R = segment(O, B) [label="R", color=blue, dash=dashed]
r = segment(O, P) [label="r", color=teal, dash=dashed]
C = intersect(u, line(B, P), other(B))
bc = segment(B, C)
l = perp(P, bc) [label="l", color=purple, label_angle=180, label_dist=11]
square = mark_right(B, P, rotate(B, P, -90)) [color=purple]
# Reflecting about the chord midpoint also gives A = P in the tangent case.
A = reflect(P, foot(O, l))
ab = segment(A, B)
ac = segment(A, C)
M = midpoint(B, C) [label_angle=280, label_dist=11]

total = dist(B,C)*dist(B,C) + dist(C,A)*dist(C,A) + dist(A,B)*dist(A,B)
