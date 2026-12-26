@version 2
@writeup "## IGO 2025 Advanced P5\n\nThe incircle of triangle $ABC$ touches the sides $AC,AB$ at points $E,F$ respectively. Circle $\\omega_{1}$ is tangent to the segments $BE,CE$ and it also touches the circumcircle of triangle $ABC$. Circle $\\omega_{2}$ is tangent to the segments $CF,BF$ and it also touches the circumcircle of triangle $ABC$. Prove that the exsimilicenter of two circles $\\omega_{1}, \\omega_{2}$ lies on the radical axis of the incircle and circumcircle of triangle $ABC$. (The exsimilicenter of two circles is the intersection point of their external common tangents.)\n"
@title "IGO 2025 Advanced P5"
# Common external tangents and a radical axis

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

# Scale each smaller triangle's incircle about E or F up to internal tangency with v.
J = incenter(B, E, C) [hidden]
r_1 = dist(J, line(B, E))
d_1 = dist(E, J)
a_1 = d_1 * d_1 - r_1 * r_1
b_1 = d_1 * dist(E, O) * cos(angle(O, E, J)) - R * r_1
k_1 = (b_1 + sqrt(b_1 * b_1 + a_1 * dist(E, A) * dist(E, C))) / a_1
ω_1 = circle(divide(E, J, k_1), k_1 * r_1) [color=blue, label="ω_1"]

K = incenter(C, F, B) [hidden]
r_2 = dist(K, line(C, F))
d_2 = dist(F, K)
a_2 = d_2 * d_2 - r_2 * r_2
b_2 = d_2 * dist(F, O) * cos(angle(O, F, K)) - R * r_2
k_2 = (b_2 + sqrt(b_2 * b_2 + a_2 * dist(F, A) * dist(F, B))) / a_2
ω_2 = circle(divide(F, K, k_2), k_2 * r_2) [color=teal, label="ω_2"]

t_1 = tangent(ω_1, ω_2, along(-), orient(+)) [color=gray, dash=dashed]
t_2 = tangent(ω_1, ω_2, along(-), orient(-)) [color=gray, dash=dashed]
X = exsimilicenter(ω_1, ω_2) [color=purple]
h = radical_axis(u, v) [color=purple]

claim X on h
