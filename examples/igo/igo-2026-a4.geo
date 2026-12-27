@version 2
@writeup "## IGO 2026 Advanced P4\n\nLet $ABCD$ be a circumscribed quadrilateral. Circle $\\omega_1$ is tangent to the lines $AB$ and $CD$, is internally tangent to the circumcircle of triangle $ABD$, and does not intersect $AD$. Circle $\\omega_2$ is tangent to the lines $AD$ and $BC$, is internally tangent to the circumcircle of triangle $ABD$, and does not intersect $AB$. Prove that the radical axis of $\\omega_1$ and $\\omega_2$ passes through the midpoint of arc $BAD$.\n"
@title "IGO 2026 Advanced P4"
# The radical axis and the midpoint of arc BAD

# Show contacts to vary the sides. Keep a convex quadrilateral with both circles defined. Try W at 201° and 210°.
@layer contacts [visible=false]
I = (0, 0) [layers=contacts]
k = circle(I, 5) [layers=contacts]
U = on(k, 21) [layers=contacts]
V = on(k, 136) [layers=contacts]
W = on(k, 178) [layers=contacts]
T = on(k, 274) [layers=contacts]
a = tangent(U, k) [hidden]
b = tangent(V, k) [hidden]
c = tangent(W, k) [hidden]
d = tangent(T, k) [hidden]

A = intersect(d, a)
B = intersect(a, b)
C = intersect(b, c)
D = intersect(c, d)
q = polygon(A, B, C, D)
Γ = circumcircle(A, B, D) [color=gray]
O = circumcenter(A, B, D) [hidden]
R = dist(O, A)
r = dist(I, U)
# Inward parallel offsets of AB and AD by Γ’s radius.
j = parallel(divide(U, I, R/r), a) [hidden]
m = parallel(divide(T, I, R/r), d) [hidden]
# Equal signed distances and the no-intersection half-plane.
P = intersect(perp_bisector(U, W), parabola(O, j), same_side(U, perp_bisector(U, T))) [hidden]
Q = intersect(perp_bisector(T, V), parabola(O, m), same_side(T, perp_bisector(U, T))) [hidden]
ω_1 = circle(P, foot(P, a)) [color=blue, label="ω_1", label_angle=225, label_dist=11]
ω_2 = circle(Q, foot(Q, d)) [color=teal, label="ω_2", label_angle=90, label_dist=11]
l = radical_axis(ω_1, ω_2) [color=purple]
M = arc_midpoint(B, A, D) [label=""]

claim M on l

assume convex(A, B, C, D)
