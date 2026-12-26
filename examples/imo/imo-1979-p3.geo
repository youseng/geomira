@version 2
@writeup "## IMO 1979 P3\n\nTwo circles in a plane intersect. Let $A$ be one of the points of intersection. Starting simultaneously from $A$ two points move with constant speeds, each point travelling along its own circle in the same sense. The two points return to $A$ simultaneously after one revolution. Prove that there is a fixed point $P$ in the plane such that, at any time, the distances from $P$ to the moving points are equal.\n"
@title "IMO 1979 P3"
# Two points moving together on intersecting circles

# Drag the blue point around its circle to advance both points by equal angles.
O_1 = (-2.5, 0) [label="", width=2]
O_2 = (2.3, -0.7) [label="", width=2]
A = (-0.35, 2.6)
u = circle(O_1, A) [color=blue]
v = circle(O_2, A) [color=teal]
X = on(u, 206) [label="", color=blue, width=4]
Y = spiral(X, O_1, A, O_2, A) [label="", color=teal, width=4]
a_1 = segment(O_1, A) [color=gray, dash=dashed]
a_2 = segment(O_2, A) [color=gray, dash=dashed]
r_1 = segment(O_1, X) [color=blue]
r_2 = segment(O_2, Y) [color=teal]
