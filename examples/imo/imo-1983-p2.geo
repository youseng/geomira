@version 2
@writeup "## IMO 1983 P2\n\nLet $A$ be one of the two distinct points of intersection of two unequal coplanar circles $C_1$ and $C_2$ with centers $O_1$ and $O_2$, respectively. One of the common tangents to the circles touches $C_1$ at $P_1$ and $C_2$ at $P_2$, while the other touches $C_1$ at $Q_1$ and $C_2$ at $Q_2$. Let $M_1$ be the midpoint of $P_1Q_1$, and $M_2$ be the midpoint of $P_2Q_2$. Prove that $\\angle O_1AO_2=\\angle M_1AM_2$.\n"
@title "IMO 1983 P2"
# Contact chords of two common tangents
# Move the common point A off the axis of centres and require unequal radii.

O_1 = (-1.6, 0)
O_2 = (1.6, 0) [label_angle=270]
# A must be off the line of centres and off their perpendicular bisector.
A = (1.5234375, 2.4988273617026344) [label_angle=48, label_dist=26]
C_1 = circle(O_1, A) [color=blue, label="C_1", label_angle=190, label_dist=12]
C_2 = circle(O_2, A) [color=teal, label="C_2", label_angle=325, label_dist=43]
P_1 = tangent_point(C_1, C_2, same_side(A, line(O_1, O_2)))
Q_1 = tangent_point(C_1, C_2, opposite_side(A, line(O_1, O_2)))
p = tangent(P_1, C_1)
q = tangent(Q_1, C_1)
P_2 = foot(O_2, p)
Q_2 = foot(O_2, q)
pq_1 = segment(P_1, Q_1) [color=blue]
pq_2 = segment(P_2, Q_2) [color=teal]
M_1 = midpoint(P_1, Q_1)
M_2 = midpoint(P_2, Q_2)
ao_1 = segment(A, O_1) [color=gray]
ao_2 = segment(A, O_2) [color=gray]
am_1 = segment(A, M_1) [color=purple]
am_2 = segment(A, M_2) [color=purple]

claim angle(O_1, A, O_2) = angle(M_1, A, M_2)
