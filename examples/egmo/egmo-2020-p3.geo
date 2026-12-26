@version 2
@writeup "## EGMO 2020 P3\n\nLet $ABCDEF$ be a convex hexagon such that $\\angle A = \\angle C = \\angle E$ and $\\angle B = \\angle D = \\angle F$ and the (interior) angle bisectors of $\\angle A, ~\\angle C,$ and $\\angle E$ are concurrent.\n\nProve that the (interior) angle bisectors of $\\angle B, ~\\angle D,$ and $\\angle F$ must also be concurrent.\n\nNote that $\\angle A = \\angle FAB$. The other interior angles of the hexagon are similarly described.\n"
@title "EGMO 2020 P3"
# Two triples of alternate angle bisectors

U = (0, 0) [label="", width=2]
E = (6.6, 0)
A = rotate(homothety(E, U, 25/33), U, 120)
C = rotate(homothety(E, U, 17/33), U, 240)
α = 57
B = intersect(rotate(ray(A, U), A, -α), rotate(ray(C, U), C, α))
D = intersect(rotate(ray(C, U), C, -α), rotate(ray(E, U), E, α))
F = intersect(rotate(ray(E, U), E, -α), rotate(ray(A, U), A, α))
p = polygon(A, B, C, D, E, F)
a = segment(A, U) [color=blue]
c = segment(C, U) [color=blue]
e = segment(E, U) [color=blue]
b = bisector(A, B, C) [color=teal, dash=dashed]
d = bisector(C, D, E) [color=teal, dash=dashed]
f = bisector(E, F, A) [color=teal, dash=dashed]
V = intersect(b, d) [hidden]

claim b, d, f concurrent
