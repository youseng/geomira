@version 2
@writeup "## IGO 2018 Intermediate P2\n\nIn convex quadrilateral $ABCD$, the diagonals $AC$ and $BD$ meet at the point $P$. We know that $\\angle DAC = 90^\\circ$ and $2 \\angle ADB = \\angle ACB$. If we have $\\angle DBC + 2 \\angle ADC = 180^\\circ$ prove that $2AP = BP$.\n"
@title "IGO 2018 Intermediate P2"
# A right angle and two angle conditions on the diagonals

A = (-4, 0)
D = (-4, 5)
T = rotate(D, A, -90) [hidden]
C = on(ray(T, homothety(T, A, 2)), 1)
θ = 2 * angle(A, D, C) - 90
g = rotate(ray(D, A), D, θ) [hidden]
B = intersect(g, rotate(ray(C, A), C, 2 * θ))
q = polygon(A, B, C, D)
s_1 = segment(A, C) [color=teal]
s_2 = segment(B, D) [color=purple]
P = intersect(s_1, s_2)
r = mark_right(D, A, C)

claim BP = 2·AP
