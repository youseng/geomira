@version 2
@writeup "## IGO 2019 Advanced P2\n\nIs it true that in any convex $n$-gon with $n > 3$, there exists a vertex and a diagonal passing through this vertex such that the angles of this diagonal with both sides adjacent to this vertex are acute?\n"
@title "IGO 2019 Advanced P2"
# A diagonal and the two sides at its endpoint
# This example uses seven sides. Toggle the diagonals from A in Layers.

@layer diagonals [visible=false]
A = (-5, -1)
B = (-2.2, -3.5)
C = (2.5, -3)
D = (5, 0.9)
E = (3.7, 3)
F = (0.2, 4.3)
G = (-3.4, 3.4)
p = polygon(A, B, C, D, E, F, G)
d_1 = segment(A, C) [color=teal, layers=diagonals]
d_2 = segment(A, D) [color=blue, layers=diagonals]
d_3 = segment(A, E) [color=teal, layers=diagonals]
d_4 = segment(A, F) [color=blue, layers=diagonals]
