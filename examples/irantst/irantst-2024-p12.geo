@version 2
@writeup "## Iran TST 2024 P12\n\nIn the triangle $ABC$, the angle $\\angle A$ is obtuse. Points $E$ and $F$ are the feet of altitudes from $B$ and $C$, respectively. Tangents to the circumcircle of $ABC$ at $B$ and $C$ intersect the line $EF$ at points $K$ and $L$, respectively. Let $\\angle CLB=135^\\circ$. Point $R$ lies on the segment $BK$ such that $KR=KL$. Point $S$ lies on the line $BK$ such that $K$ is between $B$ and $S$ and $\\angle BLS=135^\\circ$. Prove that the circle with the diameter $RS$ is tangent to the circumcircle of $ABC$.\n"
@title "Iran TST 2024 P12"
# A diameter on a tangent of an obtuse triangle
# Source: https://www.scribd.com/document/776868664/Iran-IMO-Booklet-2000-24

# Slide X strictly inside BC in the parameter layer. Keep both 135° angles and B–R–K–S in order.

# Exam 2, day 2, problem 6.

# 2024 Team Selection Test, p. 15.

# The arc through B, A and C is shown. In Layers, enable full_circle and fit the view for the entire circumcircle.
@layer full_circle [visible=false]
B = (-4, 0)
C = (4, 0)
M = midpoint(B, C) [hidden]
@layer parameter [visible=false]
X = on(segment(B, C), (sqrt(2)+1)/10) [color=purple, layers=parameter]
t = -2 - (sqrt(2)-1)*ratio(B, X, B, C)
Y = rotate(C, M, 90) [hidden]
O = homothety(Y, M, t) [hidden]
w = circle(O, B) [color=gray, layers=full_circle]
L = intersect(tangent(C, w), circle(reflect(Y, M), B), other(C)) [label_angle=10, label_dist=17]
A = reflect(C, parallel(O, line(M, L)))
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
cl = segment(C, L) [color=teal]
bl = segment(B, L) [color=gray, dash=dashed]
R = intersect(segment(B, K), circle(K, L), near(B)) [label_angle=170, label_dist=11]
S = intersect(ray(K, reflect(B, K)), perp(L, line(L, C)))
bs = segment(B, S) [color=teal]
ls = segment(L, S) [color=gray, dash=dashed]
u = diameter_circle(R, S) [color=blue]
