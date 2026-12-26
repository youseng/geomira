@version 2
@writeup "## JOM 2023 P3\n\nGiven an acute triangle $ABC$ with $AB<AC$, let $D$ be the foot of altitude from $A$ to $BC$ and let $M\\neq D$ be a point on segment $BC$. $J$ and $K$ lie on $AC$ and $AB$ respectively such that $K,J,M$ lies on a common line perpendicular to $BC$. Let the circumcircles of $\\triangle ABJ$ and $\\triangle ACK$ intersect at $O$. Prove that $J,O,M$ are collinear if and only if $M$ is the midpoint of $BC$.\n"
@title "JOM 2023 P3"
# A variable perpendicular and two circumcircles
# Source: https://artofproblemsolving.com/community/c6h3018296p27124338
# M starts at the midpoint of BC and can slide along BC. The line AB extends beyond A to K.

A = (-1.75, 5.75) [label_angle=125, label_dist=10]
B = (-4, 0)
C = (4, 0)
abc = polygon(A, B, C)
D = foot(A, B, C)
ad = segment(A, D) [color=gray, dash=dashed]
d = mark_right(A, D, B) [color=gray]
M = on(segment(B, C), 1/2) [label_angle=270, label_dist=8]
l = perp(M, line(B, C)) [hidden]
J = intersect(l, line(A, C))
K = intersect(l, line(A, B))
ak = segment(A, K) [color=gray]
km = segment(K, M) [color=purple]
m = mark_right(K, M, C) [color=purple]
u = circumcircle(A, B, J) [color=blue]
v = circumcircle(A, C, K) [color=teal]
O = intersect(u, v, other(A))
