@version 2
@writeup "## RMM 2016 P5\n\nA convex hexagon $A_{1}B_{1}A_{2}B_{2}A_{3}B_{3}$ is inscribed in a circle $\\Omega$ of radius $R$. The diagonals $A_{1}B_{2}, A_{2}B_{3}$, and $A_{3}B_{1}$ concur at $X$. For $i=1,2,3$, let $\\omega_{i}$ be the circle tangent to the segments $XA_{i}$ and $XB_{i}$, and to the arc $A_{i}B_{i}$ of $\\Omega$ not containing other vertices of the hexagon; let $r_{i}$ be the radius of $\\omega_{i}$.\n(a) Prove that $R \\geq r_{1}+r_{2}+r_{3}$.\n(b) If $R=r_{1}+r_{2}+r_{3}$, prove that the six points where the circles $\\omega_{i}$ touch the diagonals $A_{1}B_{2}, A_{2}B_{3}, A_{3}B_{1}$ are concyclic.\n"
@title "RMM 2016 P5"
# Equality in part (b)
# Use the outer layer to change the triangle. Check the six contacts and the equality in part (a) before testing the common circle.

@layer outer [visible=false]
C_1 = (-4.8, -8.95) [layers=outer]
C_2 = (7.3, -1.3) [layers=outer]
C_3 = (-5.35, 15) [layers=outer]
outerTri = polygon(C_1, C_2, C_3) [color=gray, layers=outer]
O = incenter(C_1, C_2, C_3) [hidden]
Ω = incircle(C_1, C_2, C_3) [color=blue, label="Ω", label_angle=90, label_dist=7]
M_1 = foot(O, C_2, C_3) [layers=outer]
M_2 = foot(O, C_3, C_1) [layers=outer]
M_3 = foot(O, C_1, C_2) [layers=outer]
X = intersect(line(C_1, M_1), line(C_2, M_2))
A_1 = intersect(Ω, ray(X, translate(X, C_1, C_2)), near(X))
A_2 = intersect(Ω, ray(X, translate(X, C_2, C_3)), near(X))
A_3 = intersect(Ω, ray(X, translate(X, C_3, C_1)), near(X))
B_1 = intersect(Ω, line(A_3, X), other(A_3))
B_2 = intersect(Ω, line(A_1, X), other(A_1))
B_3 = intersect(Ω, line(A_2, X), other(A_2))
p = polygon(A_1, B_1, A_2, B_2, A_3, B_3)
s_1 = segment(A_1, B_2) [color=gray]
s_2 = segment(B_1, A_3) [color=gray]
s_3 = segment(A_2, B_3) [color=gray]

# Each centre runs along an angle bisector, at internal contact with Ω.
R = radius(Ω)
x = dist(X, O)
c = x * x - R * R

G_1 = incenter(A_1, X, B_1) [hidden]
u_1 = dist(G_1, X)
v_1 = dist(G_1, line(X, A_1))
p_1 = u_1 * u_1 - v_1 * v_1
h_1 = (dist(G_1, O) * dist(G_1, O) - u_1 * u_1 - x * x) / 2 + R * v_1
k_1 = (sqrt(h_1 * h_1 - p_1 * c) - h_1) / p_1
I_1 = homothety(G_1, X, k_1) [hidden]
P_1 = foot(I_1, X, A_1) [label="", width=2]
Q_1 = foot(I_1, X, B_1) [label="", width=2]
T_1 = intersect(Ω, ray(O, I_1), near(I_1)) [hidden]
ω_1 = circle(I_1, P_1) [color=teal, label="ω_1"]

G_2 = incenter(A_2, X, B_2) [hidden]
u_2 = dist(G_2, X)
v_2 = dist(G_2, line(X, A_2))
p_2 = u_2 * u_2 - v_2 * v_2
h_2 = (dist(G_2, O) * dist(G_2, O) - u_2 * u_2 - x * x) / 2 + R * v_2
k_2 = (sqrt(h_2 * h_2 - p_2 * c) - h_2) / p_2
I_2 = homothety(G_2, X, k_2) [hidden]
P_2 = foot(I_2, X, A_2) [label="", width=2]
Q_2 = foot(I_2, X, B_2) [label="", width=2]
T_2 = intersect(Ω, ray(O, I_2), near(I_2)) [hidden]
ω_2 = circle(I_2, P_2) [color=purple, label="ω_2"]

G_3 = incenter(A_3, X, B_3) [hidden]
u_3 = dist(G_3, X)
v_3 = dist(G_3, line(X, A_3))
p_3 = u_3 * u_3 - v_3 * v_3
h_3 = (dist(G_3, O) * dist(G_3, O) - u_3 * u_3 - x * x) / 2 + R * v_3
k_3 = (sqrt(h_3 * h_3 - p_3 * c) - h_3) / p_3
I_3 = homothety(G_3, X, k_3) [hidden]
P_3 = foot(I_3, X, A_3) [label="", width=2]
Q_3 = foot(I_3, X, B_3) [label="", width=2]
T_3 = intersect(Ω, ray(O, I_3), near(I_3)) [hidden]
ω_3 = circle(I_3, P_3) [color=orange, label="ω_3"]
