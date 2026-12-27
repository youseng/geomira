@version 2
@writeup "## China TST 2021 P23\n\nFind the smallest positive real number $\\alpha$ such that, for any convex polygon $P$ of area $1$, there exists a point $M$ in the plane such that the area of the convex hull of $P\\cup Q$ does not exceed $\\alpha$. Here $Q$ is the image of $P$ under central symmetry about $M$.\n"
@title "China TST 2021 P23"
# Parallelogram with a free center
# Drag M and vary the sides while keeping area one.
# Source: https://upload.xuanyan.ws/chinese-mathematical-olympiads.pdf#page=81

A = (0, 0)
B = (1, 0)
H = divide(A, rotate(B, A, 90), 1/(dist(A, B)*dist(A, B))) [hidden]
D = on(parallel(H, line(A, B)), 0)
C = translate(D, A, B)
M = (0.69, 0.37) [color=purple]
P = polygon(A, B, C, D) [color=blue, width=2]
A' = reflect(A, M) [color=teal]
B' = reflect(B, M) [color=teal]
C' = reflect(C, M) [color=teal]
D' = reflect(D, M) [color=teal]
Q = polygon(A', B', C', D') [color=teal, width=2]

# The translated copy adds two strips with translation vector OT.
O = midpoint(A, C) [hidden]
T = reflect(O, M) [hidden]
hull = 1 + 2*area(O, T, translate(O, A, B)) + 2*area(O, T, translate(O, A, D)) [show, digits=5]
