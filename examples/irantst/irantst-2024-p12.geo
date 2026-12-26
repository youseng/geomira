@version 2
@writeup "## Iran TST 2024 P12\n\nIn the triangle $ABC$, the angle $\\angle A$ is obtuse. Points $E$ and $F$ are the feet of altitudes from $B$ and $C$, respectively. Tangents to the circumcircle of $ABC$ at $B$ and $C$ intersect the line $EF$ at points $K$ and $L$, respectively. Let $\\angle CLB=135^\\circ$. Point $R$ lies on the segment $BK$ such that $KR=KL$. Point $S$ lies on the line $BK$ such that $K$ is between $B$ and $S$ and $\\angle BLS=135^\\circ$. Prove that the circle with the diameter $RS$ is tangent to the circumcircle of $ABC$.\n"
@title "Iran TST 2024 P12"
# A diameter on a tangent of an obtuse triangle
# Source: https://www.scribd.com/document/776868664/Iran-IMO-Booklet-2000-24

# Exam 2, day 2, problem 6.

# 2024 Team Selection Test, p. 15.

# The arc through B, A and C is shown. In Layers, enable full_circle and fit the view for the entire circumcircle.
@layer full_circle [visible=false]
B = (-4, 0)
C = (4, 0)
M = midpoint(B, C) [hidden]
t = param(-23/10, -41/20, -21/10)
Y = rotate(C, M, 90) [hidden]
O = homothety(Y, M, t) [hidden]
w = circle(O, B) [color=gray, layers=full_circle]
h = (t + 1) / 2 - 1 / (t + 1)
U = homothety(Y, M, h) [hidden]
A = intersect(line(C, U), w, other(C))
abc = polygon(A, B, C)
Q = on(segment(B, C), 1/2) [hidden]
G = intersect(ray(O, Q), w, near(Q)) [hidden]
g = trace(G, Q) [color=gray]
E = foot(B, line(A, C))
F = foot(C, line(A, B))
be = segment(B, E) [color=gray]
cf = segment(C, F) [color=gray]
ae = segment(A, E)
af = segment(A, F)
ef = segment(E, F) [color=purple]
K = intersect(tangent(B, w), line(E, F))
L = intersect(tangent(C, w), line(E, F)) [label_angle=12, label_dist=21]
cl = segment(C, L) [color=teal]
bl = segment(B, L) [color=gray, dash=dashed]
R = homothety(B, K, dist(K, L) / dist(K, B)) [label_angle=170, label_dist=11]
V = rotate(B, L, -135) [hidden]
S = intersect(line(B, K), line(L, V))
bs = segment(B, S) [color=teal]
ls = segment(L, S) [color=gray, dash=dashed]
u = diameter_circle(R, S) [color=blue]
