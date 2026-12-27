@version 2
@writeup "## Iran TST 2023 P10\n\nGiven triangle $ABC$ and line $\\ell$ passing through point $A$, point $X$ on $\\ell$ is considered to be variable. Circles $\\omega_b$ and $\\omega_c$ pass through both of the points $A$ and $X$ and are tangent to sides $AB$ and $AC$, respectively. Tangents $BY$ and $CZ$ are drawn from vertices $B$ and $C$ to circles $\\omega_b$ and $\\omega_c$ respectively. Prove that as $X$ varies, the circumcircle of triangle $ZXY$ would be passing through two fixed points.\n"
@title "Iran TST 2023 P10"
# A variable point and two tangent circles
# Source: https://www.scribd.com/document/776868664/Iran-IMO-Booklet-2000-24

# Use T to choose ℓ and move only X for a fixed line. Check that both tangent circles exist, that ZXY forms a triangle and that the two candidate fixed points are distinct.

# Exam 2, problem 4.

# 2023 Team Selection Test, p. 15.

B = (-4, 0)
C = (4, 0)
A = (-1, 6.75)
abc = polygon(A, B, C)

T = (-0.5, -1.25) [hidden]
l = line(A, T) [color=gray, dash=dashed, label="ℓ", label_angle=0, label_dist=4]
X = on(l, 1) [label_angle=20, label_dist=13]
b = perp_bisector(A, X) [hidden]
U = intersect(b, perpendicular(A, line(A, B))) [hidden]
V = intersect(b, perpendicular(A, line(A, C))) [hidden]
w_b = circle(U, A) [color=blue, label="ω_b"]
w_c = circle(V, A) [color=teal, label="ω_c", label_angle=205, label_dist=7]
Y = tangent_point(B, w_b, other(A))
Z = tangent_point(C, w_c, other(A))
by = segment(B, Y) [color=blue]
cz = segment(C, Z) [color=teal]
u = circumcircle(Z, X, Y) [color=purple]
