@version 2
@writeup "## IGO 2017 Advanced P2\n\nWe have six pairwise non-intersecting circles that the radius of each is at least one (no circle lies in the interior of any other circle). Prove that the radius of any circle intersecting all the six circles, is at least one.\n"
@title "IGO 2017 Advanced P2"
# A seventh circle meeting six disjoint circles

# The six blue circles have independent radii. Drag a center to move its circle.
P_1 = (3.05, 0.1) [color=blue, width=2, label=""]
r_1 = param(1, 1.5, 1.1)
c_1 = circle(P_1, r_1) [color=blue]
P_2 = (1.7, 3.5) [color=blue, width=2, label=""]
r_2 = param(1, 1.5, 1.3)
c_2 = circle(P_2, r_2) [color=blue]
P_3 = (-2.0, 2.45) [color=blue, width=2, label=""]
r_3 = param(1, 1.5, 1.15)
c_3 = circle(P_3, r_3) [color=blue]
P_4 = (-3.9, -0.6) [color=blue, width=2, label=""]
r_4 = param(1, 1.5, 1.4)
c_4 = circle(P_4, r_4) [color=blue]
P_5 = (-1.3, -2.8) [color=blue, width=2, label=""]
r_5 = param(1, 1.5, 1)
c_5 = circle(P_5, r_5) [color=blue]
P_6 = (2, -3.3) [color=blue, width=2, label=""]
r_6 = param(1, 1.5, 1.2)
c_6 = circle(P_6, r_6) [color=blue]

O = (0, 0) [color=teal, label=""]
R = param(0.5, 5, 3.5)
k = circle(O, R) [color=teal, width=2]
