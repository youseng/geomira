@version 2
@writeup "## IGO 2017 Advanced P2\n\nWe have six pairwise non-intersecting circles that the radius of each is at least one (no circle lies in the interior of any other circle). Prove that the radius of any circle intersecting all the six circles, is at least one.\n"
@title "IGO 2017 Advanced P2"
# A seventh circle meeting six disjoint circles

# Show the radii layer to adjust each radius independently.
# Keep the six blue disks separated and the seventh circle meeting all six.
@layer radii [visible=false]
P_1 = (3.05, 0.1) [color=blue, width=2, label=""]
R_1 = on(ray(translate(P_1, (0, 0), (0, 1)), translate(P_1, (0, 0), (0, 2))), 0.1) [color=orange, layers=radii]
r_1 = dist(P_1, R_1)
c_1 = circle(P_1, r_1) [color=blue]
P_2 = (1.7, 3.5) [color=blue, width=2, label=""]
R_2 = on(ray(translate(P_2, (0, 0), (0, 1)), translate(P_2, (0, 0), (0, 2))), 0.3) [color=orange, layers=radii]
r_2 = dist(P_2, R_2)
c_2 = circle(P_2, r_2) [color=blue]
P_3 = (-2.0, 2.45) [color=blue, width=2, label=""]
R_3 = on(ray(translate(P_3, (0, 0), (0, 1)), translate(P_3, (0, 0), (0, 2))), 0.15) [color=orange, layers=radii]
r_3 = dist(P_3, R_3)
c_3 = circle(P_3, r_3) [color=blue]
P_4 = (-3.9, -0.6) [color=blue, width=2, label=""]
R_4 = on(ray(translate(P_4, (0, 0), (0, 1)), translate(P_4, (0, 0), (0, 2))), 0.4) [color=orange, layers=radii]
r_4 = dist(P_4, R_4)
c_4 = circle(P_4, r_4) [color=blue]
P_5 = (-1.3, -2.8) [color=blue, width=2, label=""]
R_5 = on(ray(translate(P_5, (0, 0), (0, 1)), translate(P_5, (0, 0), (0, 2))), 0) [color=orange, layers=radii]
r_5 = dist(P_5, R_5)
c_5 = circle(P_5, r_5) [color=blue]
P_6 = (2, -3.3) [color=blue, width=2, label=""]
R_6 = on(ray(translate(P_6, (0, 0), (0, 1)), translate(P_6, (0, 0), (0, 2))), 0.2) [color=orange, layers=radii]
r_6 = dist(P_6, R_6)
c_6 = circle(P_6, r_6) [color=blue]

O = (0, 0) [color=teal, label=""]
R_7 = on(ray(O, translate(O, (0, 0), (1, 0))), 3.5) [color=orange, layers=radii]
R = dist(O, R_7)
k = circle(O, R) [color=teal, width=2]
