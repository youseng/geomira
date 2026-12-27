@version 2
@writeup "## IMO 2005 P1\n\nSix points are chosen on the sides of an equilateral triangle $ABC$: $A_1, A_2$ on $BC$, $B_1, B_2$ on $CA$ and $C_1, C_2$ on $AB$, such that they are the vertices of a convex hexagon $A_1A_2B_1B_2C_1C_2$ with equal side lengths. Prove that the lines $A_1B_2$, $B_1C_2$ and $C_1A_2$ are concurrent.\n"
@title "IMO 2005 P1"
# An equilateral hexagon on the sides of an equilateral triangle
# Choose 0 < t < 1. All six side lengths are compared before testing the three diagonals.

B = (-5, 0)
C = (5, 0)
A = rotate(C, B, 60)
abc = polygon(A, B, C)
# For positive gap lengths with ratio r use t = r/(1+r), strictly between 0 and 1.
# The formula for k includes the common side between successive corner gaps.
t = param(0, 1, 1/3)
k = 1 / (1 + sqrt(1 - 3*t + 3*t*t))
A_1 = divide(B, C, t*k)
A_2 = divide(C, B, (1-t)*k) [label_angle=330, label_dist=12]
B_1 = divide(C, A, t*k)
B_2 = divide(A, C, (1-t)*k) [label_angle=12, label_dist=12]
C_1 = divide(A, B, t*k) [label_angle=165, label_dist=12]
C_2 = divide(B, A, (1-t)*k)
hexagon = polygon(A_1, A_2, B_1, B_2, C_1, C_2) [color=teal]
l = segment(A_1, B_2) [color=blue]
m = segment(B_1, C_2) [color=blue]
n = segment(C_1, A_2) [color=blue]

claim A_1A_2 = A_2B_1
claim A_2B_1 = B_1B_2
claim B_1B_2 = B_2C_1
claim B_2C_1 = C_1C_2
claim C_1C_2 = C_2A_1
claim concurrent(l, m, n)
