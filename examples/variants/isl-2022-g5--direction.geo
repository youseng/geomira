@version 2
@writeup "## ISL 2022 G5\n\nLet $ABC$ be a triangle, and let $\\ell_1$ and $\\ell_2$ be two parallel lines. For $i=1,2$, let $\\ell_i$ meet the lines $BC$, $CA$, and $AB$ at $X_i$, $Y_i$, and $Z_i$, respectively. Suppose that the line through $X_i$ perpendicular to $BC$, the line through $Y_i$ perpendicular to $CA$, and finally the line through $Z_i$ perpendicular to $AB$, determine a non-degenerate triangle $\\Delta_i$.\n\nShow that the circumcircles of $\\Delta_1$ and $\\Delta_2$ are tangent to each other.\n"
@title "ISL 2022 G5"
# Choose the direction
# Move W to set the direction of the first line, including a line through C. Keep both perpendicular triangles nondegenerate and the lines nonparallel to the triangle sides.

A = (0, 6)
B = (-4, 0)
C = (4, 0)
s_a = line(B, C) [color=gray, dash=dashed]
s_b = line(C, A) [color=gray, dash=dashed]
s_c = line(A, B) [color=gray, dash=dashed]
abc = polygon(A, B, C)
X_1 = on(s_a, -3/10)
W = (9/10, 73/28) [label="", color=gray]
a = line(X_1, W) [color=blue, label="ℓ₁"]
Y_1 = intersect(a, s_b)
Z_1 = intersect(a, s_c)
X_2 = on(s_a, 2/5)
b = parallel(X_2, a) [color=teal, label="ℓ₂", label_angle=0, label_dist=9]
Y_2 = intersect(b, s_b)
Z_2 = intersect(b, s_c)
x_1 = perp(X_1, s_a) [color=blue, dash=dashed]
y_1 = perp(Y_1, s_b) [color=blue, dash=dashed]
z_1 = perp(Z_1, s_c) [color=blue, dash=dashed]
P_1 = intersect(y_1, z_1) [label_angle=45, label_dist=10]
Q_1 = intersect(x_1, z_1)
R_1 = intersect(x_1, y_1)
w_1 = circumcircle(P_1, Q_1, R_1) [color=blue]
x_2 = perp(X_2, s_a) [color=teal, dash=dashed]
y_2 = perp(Y_2, s_b) [color=teal, dash=dashed]
z_2 = perp(Z_2, s_c) [color=teal, dash=dashed]
P_2 = intersect(y_2, z_2)
Q_2 = intersect(x_2, z_2)
R_2 = intersect(x_2, y_2)
w_2 = circumcircle(P_2, Q_2, R_2) [color=teal]

claim tangent(w_1, w_2)
