@version 2
@writeup "## Iran TST 2026 P5\n\nTwo circles $\\omega_1$ and $\\omega_2$ intersect at points $A$ and $B$. A fixed point $C$ lies on $\\omega_1$ and $P$ is a point varying on the line $AB$ and outside of the segment $AB$. Points $R$ and $S$ are the tangency points of the lines through $P$ and tangent to $\\omega_2$ and $Q$ is the second intersection of the line $CP$ with $\\omega_1$. Let $O$ be the center of $\\omega_2$. Prove that as $P$ is varying, the circumcircle of $\\triangle QRS$ always passes through a fixed point on the line $OC$.\n"
@title "Iran TST 2026 P5"
# Exterior ray beyond A
# Slide P past A with C fixed and keep the two tangent contacts distinct.
# Source: https://artofproblemsolving.com/community/c6h3845446p38333587

J = (-3.5, 0) [hidden]
O = (4, 0)
A = (0, 4)
w_1 = circle(J, A) [color=blue, label="ω_1", label_angle=20, label_dist=9]
w_2 = circle(O, A) [color=teal, label="ω_2"]
B = intersect(w_1, w_2, other(A))
C = on(w_1, 195)
ab = line(A, B) [color=gray]
P = on(ray(A, reflect(B, A)), 7/20) [label_angle=35, label_dist=11]
R = tangent_point(P, w_2, orient(+))
S = tangent_point(P, w_2, other(R))
pr = segment(P, R) [color=teal]
ps = segment(P, S) [color=teal]
cp = line(C, P) [color=blue]
Q = intersect(cp, w_1, other(C))
oc = line(O, C) [color=gray, dash=dashed]
u = circumcircle(Q, R, S) [color=purple]
