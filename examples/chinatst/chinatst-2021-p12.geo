@version 2
@writeup "## China TST 2021 P12\n\nFind the smallest positive real number $a$ satisfying the following condition. For any three points $A,B,C$ on the unit circle, there exists an equilateral triangle $PQR$ of side length $a$ such that $A,B,C$ all lie in the interior or on the boundary of triangle $PQR$.\n"
@title "China TST 2021 P12"
# An example of an equilateral triangle enclosing three points on a unit circle
# Source: https://upload.xuanyan.ws/chinese-mathematical-olympiads.pdf#page=79
# Test 2, Day 2, Problem 6. English translation from Chinese.

O = (0, 0) [hidden]
ω = circle(O, 1) [color=blue]
A = on(ω, 77) [color=blue]
B = on(ω, 205) [color=blue]
C = on(ω, 342) [color=blue]
a = param(2.8, 3.9, 2.92)
P = homothety(translate(O, (0, 0), (0, 1)), O, a/sqrt(3))
Q = rotate(P, O, 120)
R = rotate(P, O, -120)
pq = segment(P, Q)
pr = segment(P, R)
qr = segment(Q, R) [label="a", label_angle=90, label_dist=17]
