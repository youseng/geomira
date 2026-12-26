@version 2
@writeup "## EGMO 2016 P4\n\nTwo circles, $\\omega_{1}$ and $\\omega_{2}$, of equal radius intersect at different points $X_{1}$ and $X_{2}$. Consider a circle $\\omega$ externally tangent to $\\omega_{1}$ at a point $T_{1}$, and internally tangent to $\\omega_{2}$ at a point $T_{2}$. Prove that lines $X_{1}T_{1}$ and $X_{2}T_{2}$ intersect at a point lying on $\\omega$.\n"
@title "EGMO 2016 P4"
# Internal and external tangency to equal circles

O_1 = (-3, 0) [hidden]
O_2 = (3, 0) [hidden]
O = midpoint(O_1, O_2) [hidden]
ω_1 = circle(O_1, 5) [color=blue, label="ω_1"]
ω_2 = circle(O_2, radius(ω_1)) [color=blue, label="ω_2", label_angle=105, label_dist=11]
X_1 = intersect(ω_1, ω_2, orient(+))
X_2 = intersect(ω_1, ω_2, other(X_1)) [label_angle=285]
# The two centre distances add to twice the common radius.
U = on(circle(O, radius(ω_1)), 19) [hidden]
V = foot(U, O_1, O_2) [hidden]
K = homothety(U, V, dist(O, X_1) / radius(ω_1)) [hidden]
T_1 = intersect(ω_1, ray(O_1, K), near(K))
T_2 = intersect(ω_2, ray(O_2, K), near(K))
ω = circle(K, T_1) [color=teal, label="ω"]
a = line(X_1, T_1) [color=purple]
b = line(X_2, T_2) [color=purple]
P = intersect(a, b)

claim P on ω
