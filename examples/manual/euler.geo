@version 1
@title "Find the Euler line"
A = (1, 5)
B = (-3, 0)
C = (4, 1)
abc = polygon(A, B, C)
O = circumcenter(A, B, C) [color=blue, label_angle=255]
H = orthocenter(A, B, C) [color=purple, label_angle=105]
G = centroid(A, B, C) [color=teal, label_angle=35]
M = midpoint(B, C) [label_angle=270]
claim BM = MC
