@version 2
@writeup "## RMM 2026 P5\n\nLet $ABC$ be a triangle with $AB < AC$, let $O$ be its circumcentre and let $XYZT$ be a parallelogram inside triangle $ABC$ such that\n\n$$\\angle AXB = \\angle AZC, \\angle AZB = \\angle AXC,$$\n\n$$\\angle AYB = \\angle ATC, \\angle ATB = \\angle AYC.$$\n\nProve that the diagonals $XZ$ and $YT$ of the parallelogram intersect on the circumcircle of $BOC$.\n"
@title "RMM 2026 P5"
# Two pairs of equal viewing angles in a parallelogram

A = (-5.7, 8.7)
B = (-5, 0)
C = (5, 0)
abc = polygon(A, B, C)
O = circumcenter(A, B, C)
g = inversion(A, 1)
B' = apply(g, B) [hidden]
C' = apply(g, C) [hidden]
M = apply(g, translate(B', A, C')) [color=purple]
K = foot(M, parallel(A, line(B, C))) [hidden]
U = homothety(K, A, dist(A, M) / dist(A, K)) [hidden]
V = reflect(U, line(A, M)) [hidden]

# The two ratios set the half lengths of the diagonals relative to AM.
u = 9/20
v = 23/100
S_1 = translate(V, A, homothety(U, A, u * u)) [hidden]
S_2 = translate(V, A, homothety(U, A, v * v)) [hidden]
X = translate(M, A, homothety(S_1, A, u * dist(A, M) / dist(A, S_1))) [color=teal, label_angle=180]
Y = translate(M, A, homothety(S_2, A, v * dist(A, M) / dist(A, S_2))) [color=blue]
Z = reflect(X, M) [color=teal]
T = reflect(Y, M) [color=blue]
q = polygon(X, Y, Z, T) [color=purple]
s_1 = segment(X, Z) [color=teal, dash=dashed]
s_2 = segment(Y, T) [color=blue, dash=dashed]
ω = circumcircle(B, O, C) [color=gray]

claim M on ω
