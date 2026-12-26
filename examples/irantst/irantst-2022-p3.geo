@version 2
@writeup "## Iran TST 2022 P3\n\nIncircle $\\omega$ of triangle $ABC$ is tangent to sides $CB$ and $CA$ at $D$ and $E$, respectively. Point $X$ is the reflection of $D$ with respect to $B$. Suppose that the line $DE$ is tangent to the $A$-excircle at $Z$. Let the circumcircle of triangle $XZE$ intersects $\\omega$ at $K$, for the second time. Prove that the intersection of $BK$ and $AZ$ lies on $\\omega$.\n"
@title "Iran TST 2022 P3"
# An incircle chord tangent to an excircle
# Source: https://www.scribd.com/document/776868664/Iran-IMO-Booklet-2000-24

# 2022 Team Selection Test, p. 13.

# Change the sine of half the angle at C while preserving tangency.
B = (-4, 0) [label_angle=220, label_dist=7]
C = (4, 0)
x = param(1/4, 2/5, 1/3)
a = dist(B, C)
t = a / (1 + x)
z = a*x / (1 - x - x*x)
A = intersect(circle(B, a - t + z), circle(C, t + z), orient(+))
abc = polygon(A, B, C)
I = incenter(A, B, C) [hidden]
D = foot(I, line(C, B))
E = foot(I, line(C, A))
w = circle(I, D) [color=blue, label="ω"]
X = reflect(D, B)
xb = segment(X, B)
J = excenter(A, B, C) [hidden]
v = circle(J, dist(J, line(B, C))) [color=teal]
Z = foot(J, line(D, E)) [label_angle=295, label_dist=8]
ez = segment(E, Z) [color=gray]
u = circumcircle(X, Z, E) [color=purple]
K = intersect(u, w, other(E)) [label_angle=305, label_dist=7]
az = segment(A, Z) [color=blue]
bk = segment(B, K) [color=blue]
T = intersect(line(A, Z), line(B, K)) [label="", color=teal]

claim T on w
