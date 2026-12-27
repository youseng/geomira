@version 2
@writeup "## China TST 2021 P23\n\nFind the smallest positive real number $\\alpha$ such that, for any convex polygon $P$ of area $1$, there exists a point $M$ in the plane such that the area of the convex hull of $P\\cup Q$ does not exceed $\\alpha$. Here $Q$ is the image of $P$ under central symmetry about $M$.\n"
@title "China TST 2021 P23"
# Drag M to reflect the unit-area pentagon. Use the dashed bridges and sampleArea only when orderGap is zero.
# Source: https://upload.xuanyan.ws/chinese-mathematical-olympiads.pdf#page=81
# Test 4, Day 2, Problem 5. English translation from Chinese.

# Edit the convex pentagon on the shape layer before area normalization.
# If orderGap exceeds rounding error, hide sample_bridges and trace the new hull.

A = (0, 0) [color=blue, label=""]
@layer shape [visible=false]
U = (1, 0) [color=gray, layers=shape]
V = (0.94, 0.56) [color=gray, layers=shape]
W = (0.424728, 1.147488) [color=gray, layers=shape]
X = (-0.14, 0.88) [color=gray, layers=shape]
raw = polygon(A, U, V, W, X) [color=gray, dash=dashed, layers=shape]
k = 1/sqrt(area(A, U, V, W, X))
B = homothety(U, A, k) [color=blue, label=""]
C = homothety(V, A, k) [color=blue, label=""]
D = homothety(W, A, k) [color=blue, label=""]
E = homothety(X, A, k) [color=blue, label="P", label_angle=144, label_dist=19]
P = polygon(A, B, C, D, E) [color=blue, width=2]
M = (0.6164, 0.4528) [color=purple]
A' = reflect(A, M) [color=teal, label=""]
B' = reflect(B, M) [color=teal, label=""]
C' = reflect(C, M) [color=teal, label=""]
D' = reflect(D, M) [color=teal, label=""]
E' = reflect(E, M) [color=teal, label="Q", label_angle=324, label_dist=19]
Q = polygon(A', B', C', D', E') [color=teal, width=2]
@layer sample_bridges [visible=true]
u = segment(A, D') [color=purple, dash=dashed, layers=sample_bridges]
v = segment(D, A') [color=purple, dash=dashed, layers=sample_bridges]

# The six signed triangle areas about x sum to the signed area of the proposed boundary.
# Equality after taking absolute values tests that every edge has x on the same interior side.
# Central symmetry gives identical excesses for the five reflected vertices.
command excess(x: point, a: point, b: point, c: point, d: point, e: point, f: point)
  result gap = area(x, a, b) + area(x, b, c) + area(x, c, d) + area(x, d, e) + area(x, e, f) + area(x, f, a) - area(a, b, c, d, e, f)
end
sampleArea = area(E, A, D', E', A', D)
orderGap = excess(A, E, A, D', E', A', D) + excess(B, E, A, D', E', A', D) + excess(C, E, A, D', E', A', D) + excess(D, E, A, D', E', A', D) + excess(E, E, A, D', E', A', D)
