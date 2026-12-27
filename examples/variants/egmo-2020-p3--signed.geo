@version 2
@writeup "## EGMO 2020 P3\n\nLet $ABCDEF$ be a convex hexagon such that $\\angle A = \\angle C = \\angle E$ and $\\angle B = \\angle D = \\angle F$ and the (interior) angle bisectors of $\\angle A, ~\\angle C,$ and $\\angle E$ are concurrent.\n\nProve that the (interior) angle bisectors of $\\angle B, ~\\angle D,$ and $\\angle F$ must also be concurrent.\n\nNote that $\\angle A = \\angle FAB$. The other interior angles of the hexagon are similarly described.\n"
@title "EGMO 2020 P3"
# Signed distances
# Slide both colored points along line UE. Keep 30° < α < 90° and a convex hexagon. Check which bisector rays contain U.

U = (0, 0) [label="", width=2]
E = (6.6, 0)
p_0 = on(line(U,E),25/33) [label="", color=orange]
q_0 = on(line(U,E),17/33) [label="", color=teal]
A = rotate(p_0,U,120)
C = rotate(q_0,U,240)
α = param(30,90,57)
j_A = ray(A,translate(A,rotate(E,U,120),U)) [hidden]
j_C = ray(C,translate(C,rotate(E,U,240),U)) [hidden]
j_E = ray(E,U) [hidden]
B = intersect(rotate(j_A, A, -α), rotate(j_C, C, α))
D = intersect(rotate(j_C, C, -α), rotate(j_E, E, α))
F = intersect(rotate(j_E, E, -α), rotate(j_A, A, α))
p = polygon(A, B, C, D, E, F)
a = line(U, rotate(E,U,120)) [color=blue]
c = line(U, rotate(E,U,240)) [color=blue]
e = line(E,U) [color=blue]
b = bisector(A, B, C) [color=teal, dash=dashed]
d = bisector(C, D, E) [color=teal, dash=dashed]
f = bisector(E, F, A) [color=teal, dash=dashed]
V = intersect(b, d) [hidden]

claim b, d, f concurrent
