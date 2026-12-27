@version 2
@writeup "## IGO 2025 Advanced P5\n\nThe incircle of triangle $ABC$ touches the sides $AC,AB$ at points $E,F$ respectively. Circle $\\omega_{1}$ is tangent to the segments $BE,CE$ and it also touches the circumcircle of triangle $ABC$. Circle $\\omega_{2}$ is tangent to the segments $CF,BF$ and it also touches the circumcircle of triangle $ABC$. Prove that the exsimilicenter of two circles $\\omega_{1}, \\omega_{2}$ lies on the radical axis of the incircle and circumcircle of triangle $ABC$. (The exsimilicenter of two circles is the intersection point of their external common tangents.)\n"
@title "IGO 2025 Advanced P5"
# Common external tangents and a radical axis
# Keep all four contacts on the given segments and the two circles of unequal radii.

A = (-1.5, 6)
B = (-4, 0)
C = (4, 0)
abc = polygon(A, B, C)
u = incircle(A, B, C) [color=gray]
v = circumcircle(A, B, C) [color=gray]
O = center(v) [hidden]
R = radius(v)
E = foot(center(u), A, C)
F = foot(center(u), A, B)
be = segment(B, E) [color=blue]
cf = segment(C, F) [color=teal]

# The two directrices are R away from AC and AB, toward the opposite vertex.
V_1 = intersect(perp(E, line(A, C)), circle(E, R), same_side(B, line(A, C))) [hidden]
V_2 = intersect(perp(F, line(A, B)), circle(F, R), same_side(C, line(A, B))) [hidden]
J = intersect(bisector(B, E, C), parabola(O, parallel(V_1, line(A, C))), same_side(B, line(A, C))) [hidden]
K = intersect(bisector(C, F, B), parabola(O, parallel(V_2, line(A, B))), same_side(C, line(A, B))) [hidden]
ω_1 = circle(J, foot(J, A, C)) [color=blue, label="ω_1"]
ω_2 = circle(K, foot(K, A, B)) [color=teal, label="ω_2"]
t_1 = tangent(ω_1, ω_2, along(-), orient(+)) [color=gray, dash=dashed]
t_2 = tangent(ω_1, ω_2, along(-), orient(-)) [color=gray, dash=dashed]
X = exsimilicenter(ω_1, ω_2) [color=purple]
h = radical_axis(u, v) [color=purple]

claim X on h
