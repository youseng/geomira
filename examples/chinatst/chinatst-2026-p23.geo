@version 2
@writeup "## China TST 2026 P23\n\nLet triangle $ABC$ have side lengths $a, b, c$ and circumcircle $\\Gamma$. For a point $P \\in \\Gamma$, denote by $\\ell_P$ the Simson line of $P$ with respect to triangle $ABC$. Define the set\n$$S = \\{\\ell_{P_1} \\cap \\ell_{P_2} : P_1, P_2 \\in \\Gamma,\\ P_1 \\neq P_2\\}.$$\nFind the area of the smallest convex set containing $S$ in terms of $a, b, c$.\n"
@title "China TST 2026 P23"
# One intersection of two Simson lines of the same triangle
# Source: https://artofproblemsolving.com/community/c6h3805518p37651117
# Test 2, Day 4, Problem 23. Lines ℓ₁ and ℓ₂ correspond to P₁ and P₂, respectively.

# Move two distinct points on Γ. Each pair gives one member W of S. At a vertex use the distinct feet to define its Simson line.

@layer projections
A = (2.1, 2.9)
B = (-4, -2)
C = (4, -2)
a = segment(B, C) [label="a", label_angle=270, label_dist=14]
b = segment(C, A) [label="b", label_angle=20, label_dist=16]
c = segment(A, B) [label="c", label_angle=130, label_dist=16]
O = circumcenter(A, B, C) [hidden]
Γ = circle(O, A) [color=gray]
name = text(rotate(C, O, -112), "Γ") [color=gray, label_angle=235, label_dist=16]
P_1 = on(Γ, 93) [color=blue]
P_2 = on(Γ, 306) [color=teal]
X_1 = foot(P_1, B, C) [color=blue, label="", layers=projections]
Y_1 = foot(P_1, C, A) [color=blue, label="", layers=projections]
Z_1 = foot(P_1, A, B) [color=blue, label="", layers=projections]
X_2 = foot(P_2, B, C) [color=teal, label="", layers=projections]
Y_2 = foot(P_2, C, A) [color=teal, label="", layers=projections]
Z_2 = foot(P_2, A, B) [color=teal, label="", layers=projections]
ay = otherwise(segment(A, Y_1), segment(A, C)) [color=gray, layers=projections]
cy = otherwise(segment(C, Y_2), segment(C, A)) [color=gray, layers=projections]
px_1 = otherwise(segment(P_1, X_1), otherwise(segment(P_1, Y_1), segment(P_1, Z_1))) [color=blue, dash=dashed, opacity=0.66, layers=projections]
py_1 = otherwise(segment(P_1, Y_1), otherwise(segment(P_1, X_1), segment(P_1, Z_1))) [color=blue, dash=dashed, opacity=0.66, layers=projections]
pz_1 = otherwise(segment(P_1, Z_1), otherwise(segment(P_1, X_1), segment(P_1, Y_1))) [color=blue, dash=dashed, opacity=0.66, layers=projections]
px_2 = otherwise(segment(P_2, X_2), otherwise(segment(P_2, Y_2), segment(P_2, Z_2))) [color=teal, dash=dashed, opacity=0.66, layers=projections]
py_2 = otherwise(segment(P_2, Y_2), otherwise(segment(P_2, X_2), segment(P_2, Z_2))) [color=teal, dash=dashed, opacity=0.66, layers=projections]
pz_2 = otherwise(segment(P_2, Z_2), otherwise(segment(P_2, X_2), segment(P_2, Y_2))) [color=teal, dash=dashed, opacity=0.66, layers=projections]
g_1 = otherwise(line(X_1, Y_1), line(X_1, Z_1)) [color=blue, width=2]
g_2 = otherwise(line(X_2, Y_2), line(X_2, Z_2)) [color=teal, width=2]
W = intersect(g_1, g_2) [color=purple, label=""]
n_1 = text(homothety(X_1, W, 1.75), "ℓ₁") [color=blue, label_angle=135, label_dist=11]
n_2 = text(homothety(Z_2, W, 1.8), "ℓ₂") [color=teal, label_angle=119, label_dist=17]
