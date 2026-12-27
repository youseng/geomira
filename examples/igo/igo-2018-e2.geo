@version 2
@writeup "## IGO 2018 Elementary P2\n\nConvex hexagon $A_1A_2A_3A_4A_5A_6$ lies in the interior of convex hexagon $B_1B_2B_3B_4B_5B_6$ such that $A_1A_2 \\parallel B_1B_2$, $A_2A_3 \\parallel B_2B_3$,..., $A_6A_1 \\parallel B_6B_1$. Prove that the areas of simple hexagons $A_1B_2A_3B_4A_5B_6$ and $B_1A_2B_3A_4B_5A_6$ are equal. (A simple hexagon is a hexagon which does not intersect itself.)\n"
@title "IGO 2018 Elementary P2"
# Alternating vertices of nested hexagons
# Show offsets to move one inner side at a time. Keep both hexagons convex, one inside the other, and both alternating polygons simple.

B_1 = (-4, 2)
B_2 = (0, 4)
B_3 = (4.5, 2.5)
B_4 = (5, -0.7)
B_5 = (1, -3.6)
B_6 = (-4.6, -2)
outer = polygon(B_1, B_2, B_3, B_4, B_5, B_6)

@layer offsets [visible=false]
O = centroid(B_1, B_3, B_5) [hidden]
T_1 = on(line(O, B_1), 31/50) [color=orange, layers=offsets]
l_1 = parallel(T_1, line(B_1, B_2)) [hidden]
T_2 = on(line(O, B_2), 53/100) [color=orange, layers=offsets]
l_2 = parallel(T_2, line(B_2, B_3)) [hidden]
T_3 = on(line(O, B_3), 67/100) [color=orange, layers=offsets]
l_3 = parallel(T_3, line(B_3, B_4)) [hidden]
T_4 = on(line(O, B_4), 29/50) [color=orange, layers=offsets]
l_4 = parallel(T_4, line(B_4, B_5)) [hidden]
T_5 = on(line(O, B_5), 69/100) [color=orange, layers=offsets]
l_5 = parallel(T_5, line(B_5, B_6)) [hidden]
T_6 = on(line(O, B_6), 61/100) [color=orange, layers=offsets]
l_6 = parallel(T_6, line(B_6, B_1)) [hidden]
A_1 = intersect(l_6, l_1)
A_2 = intersect(l_1, l_2)
A_3 = intersect(l_2, l_3)
A_4 = intersect(l_3, l_4)
A_5 = intersect(l_4, l_5)
A_6 = intersect(l_5, l_6)
inner = polygon(A_1, A_2, A_3, A_4, A_5, A_6)

@layer first
@layer second
p = polygon(A_1, B_2, A_3, B_4, A_5, B_6) [color=blue, layers=first]
q = polygon(B_1, A_2, B_3, A_4, B_5, A_6) [color=teal, layers=second]

assume convex(B_1, B_2, B_3, B_4, B_5, B_6)
assume convex(A_1, A_2, A_3, A_4, A_5, A_6)
assume A_1 inside outer
assume A_2 inside outer
assume A_3 inside outer
assume A_4 inside outer
assume A_5 inside outer
assume A_6 inside outer
