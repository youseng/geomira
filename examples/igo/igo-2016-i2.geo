@version 2
@writeup "## IGO 2016 Intermediate P2\n\nLet two circles $C_1$ and $C_2$ intersect in points $A$ and $B$. The tangent to $C_1$ at $A$ intersects $C_2$ in $P$ and the line $PB$ intersects $C_1$ for the second time in $Q$ (suppose that $Q$ is outside $C_2$). The tangent to $C_2$ from $Q$ intersects $C_1$ and $C_2$ in $C$ and $D$, respectively (The points $A$ and $D$ lie on different sides of the line $PQ$). Show that $AD$ is bisector of the angle $CAP$.\n"
@title "IGO 2016 Intermediate P2"
# Tangents at a common point and from an exterior point

O_1 = (-2, 0) [hidden]
O_2 = (2, 0) [hidden]
A = (-0.9, 1.7)
c_1 = circle(O_1, A) [color=blue, label="C_1", label_angle=129, label_dist=42]
c_2 = circle(O_2, A) [color=teal, label="C_2"]
B = intersect(c_1, c_2, other(A))
g = tangent(A, c_1) [color=blue]
P = intersect(g, c_2, other(A))
Q = intersect(line(P, B), c_1, other(B))
s_1 = segment(P, Q)
D = tangent_point(Q, c_2, opposite_side(A, line(P, Q)))
h = line(Q, D) [color=teal]
C = intersect(h, c_1, other(Q))
s_2 = segment(A, C)
s_3 = segment(A, D) [color=purple]

claim ∠CAD = ∠DAP
