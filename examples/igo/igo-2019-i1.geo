@version 2
@writeup "## IGO 2019 Intermediate P1\n\nTwo circles $\\omega_1$ and $\\omega_2$ with centers $O_1$ and $O_2$ respectively intersect each other at points $A$ and $B$, and point $O_1$ lies on $\\omega_2$. Let $P$ be an arbitrary point lying on $\\omega_1$. Lines $BP, AP$ and $O_1O_2$ cut $\\omega_2$ for the second time at points $X$, $Y$ and $C$, respectively. Prove that quadrilateral $XPYC$ is a parallelogram.\n"
@title "IGO 2019 Intermediate P1"
# A variable point on one of two intersecting circles

O_1 = (-1.5, 0)
O_2 = (1.5, 0)
ω_1 = circle(O_1, 2.3) [color=blue, label="ω_1"]
ω_2 = circle(O_2, O_1) [color=teal, label="ω_2"]
A = intersect(ω_1, ω_2, orient(+))
B = intersect(ω_1, ω_2, orient(-))
P = on(ω_1, 135) [label_angle=80, label_dist=11]
C = intersect(line(O_1, O_2), ω_2, other(O_1))
X = intersect(line(B, P), ω_2, other(B))
Y = intersect(line(A, P), ω_2, other(A))
base = segment(O_1, C) [color=gray, dash=dashed]
bx = segment(B, X) [color=gray, dash=dashed]
ay = segment(A, Y) [color=gray, dash=dashed]
quad = polygon(X, P, Y, C) [color=purple]

claim parallel(line(X, P), line(Y, C))
claim parallel(line(P, Y), line(C, X))
