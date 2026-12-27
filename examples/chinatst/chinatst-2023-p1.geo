@version 2
@writeup "## China TST 2023 P1\n\nGiven an integer $n \\geq 2$, suppose there is a point $P$ inside a convex cyclic $2n$-gon $A_1 \\ldots A_{2n}$ satisfying\n\n$$\\angle PA_1A_2 = \\angle PA_2A_3 = \\ldots = \\angle PA_{2n}A_1.$$\n\nProve that\n\n$$\\prod_{i=1}^{n} \\left|A_{2i - 1}A_{2i} \\right| = \\prod_{i=1}^{n} \\left|A_{2i}A_{2i+1} \\right|,$$\n\nwhere $A_{2n + 1} = A_1$.\n"
@title "China TST 2023 P1"
# Alternating sides of an inscribed polygon, illustrated with n = 3
# Source: https://pythagoras.eisatopon.gr/p/cnt.2023.1.1
# Test 1, Day 1, Problem 1.

# Slide P along the radius, including O and excluding U, and turn A₁ on the circle. Check the closing angle and compare the two products.

O = (0, 0) [hidden]
ω = circle(O, 5) [color=gray]
U = on(ω, 0) [hidden]
P = on(segment(O, U), 1/sqrt(3)) [color=purple]
# For a single turn use sin θ = √(1 − (OP/OU)²) cos(90°/n).
r = ratio(O, P, O, U)
s = sqrt(1-r*r)*cos(90/3)
J = divide(O, rotate(U, O, 90), s) [hidden]
K = intersect(ω, parallel(J, line(O, U)), near(U)) [hidden]
θ = angle(U, O, K)
A_1 = on(ω, 10)
A_2 = intersect(ω, ray(A_1, rotate(P, A_1, -θ)), other(A_1))
A_3 = intersect(ω, ray(A_2, rotate(P, A_2, -θ)), other(A_2))
A_4 = intersect(ω, ray(A_3, rotate(P, A_3, -θ)), other(A_3))
A_5 = intersect(ω, ray(A_4, rotate(P, A_4, -θ)), other(A_4))
A_6 = intersect(ω, ray(A_5, rotate(P, A_5, -θ)), other(A_5))
a = segment(A_1, A_2) [color=blue, width=2]
b = segment(A_2, A_3) [color=teal, width=2]
c = segment(A_3, A_4) [color=blue, width=2]
d = segment(A_4, A_5) [color=teal, width=2]
e = segment(A_5, A_6) [color=blue, width=2]
f = segment(A_6, A_1) [color=teal, width=2]
p_1 = segment(P, A_1)
p_2 = segment(P, A_2)
p_3 = segment(P, A_3)
p_4 = segment(P, A_4)
p_5 = segment(P, A_5)
p_6 = segment(P, A_6)
m_1 = mark_angle(P, A_1, A_2) [color=purple]
m_2 = mark_angle(P, A_2, A_3) [color=purple]
m_3 = mark_angle(P, A_3, A_4) [color=purple]
m_4 = mark_angle(P, A_4, A_5) [color=purple]
m_5 = mark_angle(P, A_5, A_6) [color=purple]
m_6 = mark_angle(P, A_6, A_1) [color=purple]
closing = angle(P, A_6, A_1)
odd = dist(A_1, A_2)*dist(A_3, A_4)*dist(A_5, A_6)
even = dist(A_2, A_3)*dist(A_4, A_5)*dist(A_6, A_1)
