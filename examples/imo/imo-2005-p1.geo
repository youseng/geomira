@version 2
@writeup "## IMO 2005 P1\n\nSix points are chosen on the sides of an equilateral triangle $ABC$: $A_1, A_2$ on $BC$, $B_1, B_2$ on $CA$ and $C_1, C_2$ on $AB$, such that they are the vertices of a convex hexagon $A_1A_2B_1B_2C_1C_2$ with equal side lengths. Prove that the lines $A_1B_2$, $B_1C_2$ and $C_1A_2$ are concurrent.\n"
@title "IMO 2005 P1"
# An equilateral hexagon on the sides of an equilateral triangle

B = (-5, 0)
C = (5, 0)
A = rotate(C, B, 60)
abc = polygon(A, B, C)
r = param(1/3, 3, 1/2)
s = sqrt(1 + r * r - r)
k = 1 / (1 + r + s)
A_1 = divide(B, C, r * k)
A_2 = divide(C, B, k) [label_angle=330, label_dist=12]
B_1 = divide(C, A, r * k)
B_2 = divide(A, C, k) [label_angle=12, label_dist=12]
C_1 = divide(A, B, r * k) [label_angle=165, label_dist=12]
C_2 = divide(B, A, k)
hexagon = polygon(A_1, A_2, B_1, B_2, C_1, C_2) [color=teal]
l = segment(A_1, B_2) [color=blue]
m = segment(B_1, C_2) [color=blue]
n = segment(C_1, A_2) [color=blue]

claim concurrent(l, m, n)
