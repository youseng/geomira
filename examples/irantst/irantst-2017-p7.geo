@version 2
@writeup "## Iran TST 2017 P7\n\n$ABCD$ is a trapezoid with $AB\\parallel CD$. Suppose that the diagonals intersect at $P$. Let $\\omega_1$ be a circle passing through $B$ and tangent to $AC$ at $A$. Let $\\omega_2$ be a circle passing through $C$ and tangent to $BD$ at $D$. $\\omega_3$ is the circumcircle of triangle $BPC$. Prove that the common chord of circles $\\omega_1,\\omega_3$ and the common chord of circles $\\omega_2,\\omega_3$ intersect each other on $AD$.\n"
@title "Iran TST 2017 P7"
# Three circles on the diagonals of a trapezoid
# Source: https://www.scribd.com/document/776868664/Iran-IMO-Booklet-2000-24

# Use the common chord lines. Their segments do not reach T.

# Test 2, day 1, problem 1.

# 2017 Team Selection Test, p. 14.

A = (-4, 0)
B = (4, 0)
D = (-2.75, 9)
C = on(parallel(D, line(A, B)), 59/64)
abcd = polygon(A, B, C, D)
ac = segment(A, C) [color=gray]
bd = segment(B, D) [color=gray]
P = intersect(ac, bd)
U = intersect(perp_bisector(A, B), perpendicular(A, line(A, C))) [hidden]
V = intersect(perp_bisector(C, D), perpendicular(D, line(B, D))) [hidden]
w_1 = circle(U, A) [color=teal, label="ω_1", label_angle=250, label_dist=21]
w_2 = circle(V, D) [color=blue, label="ω_2"]
w_3 = circumcircle(B, P, C) [color=purple, label="ω_3"]
E = intersect(w_1, w_3, other(B)) [label=""]
F = intersect(w_2, w_3, other(C)) [label=""]
T = radical_center(w_1, w_2, w_3) [label="", color=purple]
bt = segment(B, T) [color=teal]
ct = segment(C, T) [color=blue]
