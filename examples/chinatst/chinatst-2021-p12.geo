@version 2
@writeup "## China TST 2021 P12\n\nFind the smallest positive real number $a$ satisfying the following condition. For any three points $A,B,C$ on the unit circle, there exists an equilateral triangle $PQR$ of side length $a$ such that $A,B,C$ all lie in the interior or on the boundary of triangle $PQR$.\n"
@title "China TST 2021 P12"
# An example of an equilateral triangle enclosing three points on a unit circle
# Source: https://upload.xuanyan.ws/chinese-mathematical-olympiads.pdf#page=79
# Test 2, Day 2, Problem 6. English translation from Chinese.

# Drag T and P to translate, rotate and resize the triangle. A point is covered exactly when its excess is zero.

O = midpoint((-1, 0), (1, 0)) [hidden]
ω = circle(O, 1) [color=blue]
A = on(ω, 77) [color=blue]
B = on(ω, 205) [color=blue]
C = on(ω, 342) [color=blue]
T = (0, 0) [color=teal]
P = (0, 1.6858627860337072)
Q = rotate(P, T, 120)
R = rotate(P, T, -120)
a = dist(Q, R) [show, digits=6]
pq = segment(P, Q)
pr = segment(P, R)
qr = segment(Q, R) [label="a", label_angle=90, label_dist=17]

# Distances to the three sidelines sum to the altitude exactly inside the closed triangle.
# A positive excess identifies an uncovered point.
height = dist(P, line(Q, R))
excessA = dist(A, line(Q, R)) + dist(A, line(R, P)) + dist(A, line(P, Q)) - height
excessB = dist(B, line(Q, R)) + dist(B, line(R, P)) + dist(B, line(P, Q)) - height
excessC = dist(C, line(Q, R)) + dist(C, line(R, P)) + dist(C, line(P, Q)) - height
