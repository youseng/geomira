@version 2
@writeup "## China TST 2021 P23\n\nFind the smallest positive real number $\\alpha$ such that, for any convex polygon $P$ of area $1$, there exists a point $M$ in the plane such that the area of the convex hull of $P\\cup Q$ does not exceed $\\alpha$. Here $Q$ is the image of $P$ under central symmetry about $M$.\n"
@title "China TST 2021 P23"
# An example of a unit-area pentagon, its central reflection and their convex hull
# Source: https://upload.xuanyan.ws/chinese-mathematical-olympiads.pdf#page=81
# Test 4, Day 2, Problem 5. English translation from Chinese.

A = (0, 0) [color=blue, label=""]
U = translate(A, (0, 0), (1, 0)) [hidden]
V = translate(A, (0, 0), (0.94, 0.56)) [hidden]
W = translate(A, (0, 0), (0.45, 1.14)) [hidden]
X = translate(A, (0, 0), (-0.14, 0.88)) [hidden]
k = 1/sqrt(area(A, U, V, W, X))
B = homothety(U, A, k) [color=blue, label=""]
C = homothety(V, A, k) [color=blue, label=""]
Y = homothety(W, A, k) [hidden]
E = homothety(X, A, k) [color=blue, label="P", label_angle=144, label_dist=19]
D = on(segment(translate(Y, E, divide(E, C, 0.11)), translate(Y, C, divide(C, E, 0.18))), 0.46) [color=blue, label=""]
P = polygon(A, B, C, D, E) [color=blue, width=2]
M = on(segment(translate(A, (0, 0), (0.51, 0.43)), translate(A, (0, 0), (0.79, 0.49))), 0.38) [color=purple]
A' = reflect(A, M) [color=teal, label=""]
B' = reflect(B, M) [color=teal, label=""]
C' = reflect(C, M) [color=teal, label=""]
D' = reflect(D, M) [color=teal, label=""]
E' = reflect(E, M) [color=teal, label="Q", label_angle=324, label_dist=19]
Q = polygon(A', B', C', D', E') [color=teal, width=2]
u = segment(A, D') [color=purple, dash=dashed]
v = segment(D, A') [color=purple, dash=dashed]
