@version 2
@writeup "## IGO 2018 Elementary P2\n\nConvex hexagon $A_1A_2A_3A_4A_5A_6$ lies in the interior of convex hexagon $B_1B_2B_3B_4B_5B_6$ such that $A_1A_2 \\parallel B_1B_2$, $A_2A_3 \\parallel B_2B_3$,..., $A_6A_1 \\parallel B_6B_1$. Prove that the areas of simple hexagons $A_1B_2A_3B_4A_5B_6$ and $B_1A_2B_3A_4B_5A_6$ are equal. (A simple hexagon is a hexagon which does not intersect itself.)\n"
@title "IGO 2018 Elementary P2"
# Alternating vertices of nested hexagons

B_1 = (-4, 2)
B_2 = (0, 4)
B_3 = (4.5, 2.5)
B_4 = (5, -0.7)
B_5 = (1, -3.6)
B_6 = (-4.6, -2)
outer = polygon(B_1, B_2, B_3, B_4, B_5, B_6)

O = centroid(B_1, B_3, B_5) [hidden]
l_1 = parallel(homothety(B_1, O, 31/50), line(B_1, B_2)) [hidden]
l_2 = parallel(homothety(B_2, O, 53/100), line(B_2, B_3)) [hidden]
l_3 = parallel(homothety(B_3, O, 67/100), line(B_3, B_4)) [hidden]
l_4 = parallel(homothety(B_4, O, 29/50), line(B_4, B_5)) [hidden]
l_5 = parallel(homothety(B_5, O, 69/100), line(B_5, B_6)) [hidden]
l_6 = parallel(homothety(B_6, O, 61/100), line(B_6, B_1)) [hidden]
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
