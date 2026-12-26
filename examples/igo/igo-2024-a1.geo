@version 2
@writeup "## IGO 2024 Advanced P1\n\nAn equilateral triangle is split into $4$ triangles with equal area; three congruent triangles $\\bigtriangleup ABX,\\bigtriangleup BCY, \\bigtriangleup CAZ$, and a smaller equilateral triangle $\\bigtriangleup XYZ$, as shown. Prove that the points $X, Y, Z$ lie on the incircle of triangle $\\bigtriangleup ABC$.\n"
@title "IGO 2024 Advanced P1"
# An equilateral triangle cut into four equal areas

B = (-4, 0)
C = (4, 0)
A = rotate(C, B, 60)
abc = polygon(A, B, C)
O = centroid(A, B, C) [hidden]
Y = divide(divide(B, C, (3 - sqrt(5)) / 6), A, 1/4)
X = rotate(Y, O, -120) [label_angle=150, label_dist=11]
Z = rotate(Y, O, 120)
ax = segment(A, X)
by = segment(B, Y)
cz = segment(C, Z)
xyz = polygon(X, Y, Z) [color=blue]
u = incircle(A, B, C) [color=teal, dash=dashed]

claim X on u
claim Y on u
claim Z on u
