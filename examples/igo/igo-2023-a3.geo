@version 2
@writeup "## IGO 2023 Advanced P3\n\nWe have chosen a finite number of points, $A_1, A_2, \\ldots, A_n$ on the segment $S$ with length $L$. For each point $A_i$, let $c_i$ be a closed disk with center $A_i$ and radius less than or equal to $1$. Denote the union of $c_i$’s by $C$. Prove that the perimeter of $C$ is less than $4L+8$.\n"
@title "IGO 2023 Advanced P3"
# The perimeter of a union of disks
# Slide the four centres along S. Their ranges preserve this chain of overlaps so the six blue arcs outline its union.

@layer perimeter
X = (-2, 0) [label=""]
Y = on(circle(X, 4), 0) [label=""]
S = segment(X, Y) [label="S", label_angle=270, label_dist=8]
A_1 = on(segment(divide(X, Y, 5/100), divide(X, Y, 11/100)), 1/2) [label_angle=90, label_dist=14]
A_2 = on(segment(divide(X, Y, 33/100), divide(X, Y, 39/100)), 1/2) [label_angle=90, label_dist=14]
A_3 = on(segment(divide(X, Y, 61/100), divide(X, Y, 67/100)), 1/2) [label_angle=90, label_dist=14]
A_4 = on(segment(divide(X, Y, 89/100), divide(X, Y, 95/100)), 1/2) [label_angle=90, label_dist=14]
c_1 = circle(A_1, 0.8) [color=gray, dash=dashed]
c_2 = circle(A_2, 0.78) [color=gray, dash=dashed]
c_3 = circle(A_3, 0.8) [color=gray, dash=dashed]
c_4 = circle(A_4, 0.8) [color=gray, dash=dashed]

n_1 = text(on(c_1, 90), "c_1") [label_angle=90, label_dist=16]
n_2 = text(on(c_2, 90), "c_2") [label_angle=90, label_dist=16]
n_3 = text(on(c_3, 90), "c_3") [label_angle=90, label_dist=16]
n_4 = text(on(c_4, 90), "c_4") [label_angle=90, label_dist=16]

P_1 = intersect(c_1, c_2, orient(+)) [hidden]
Q_1 = intersect(c_1, c_2, other(P_1)) [hidden]
P_2 = intersect(c_2, c_3, orient(+)) [hidden]
Q_2 = intersect(c_2, c_3, other(P_2)) [hidden]
P_3 = intersect(c_3, c_4, orient(+)) [hidden]
Q_3 = intersect(c_3, c_4, other(P_3)) [hidden]
a = arc(P_1, reflect(P_1, A_1), Q_1) [color=blue, width=2.4, layers=perimeter]
b = arc(P_1, intersect(perp(A_2, line(X, Y)), c_2, near(P_1)), P_2) [color=blue, width=2.4, layers=perimeter]
c = arc(Q_1, intersect(perp(A_2, line(X, Y)), c_2, near(Q_1)), Q_2) [color=blue, width=2.4, layers=perimeter]
d = arc(P_2, intersect(perp(A_3, line(X, Y)), c_3, near(P_2)), P_3) [color=blue, width=2.4, layers=perimeter]
e = arc(Q_2, intersect(perp(A_3, line(X, Y)), c_3, near(Q_2)), Q_3) [color=blue, width=2.4, layers=perimeter]
f = arc(P_3, reflect(P_3, A_4), Q_3) [color=blue, width=2.4, layers=perimeter]
