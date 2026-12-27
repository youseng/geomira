@version 2
@writeup "## China TST 2016 P15\n\nIn cyclic quadrilateral $ABCD$, $AB>BC$, $AD>DC$, $I,J$ are the incenters of $\\triangle ABC$,$\\triangle ADC$ respectively. The circle with diameter $AC$ meets segment $IB$ at $X$, and the extension of $JD$ at $Y$. Prove that if the four points $B,I,J,D$ are concyclic, then $X,Y$ are the reflections of each other across $AC$.\n"
@title "China TST 2016 P15"
# The incenters of two triangles on opposite sides of a diagonal
# Source: https://artofproblemsolving.com/community/c6h1217107p6063789
# Test 3, Day 1, Problem 3.

# Retain D on the C side of UW, with I–X–B and J–D–Y in order.

A = (-4, 0)
C = (4, 0)
M = midpoint(A, C) [hidden]
O = on(ray(M, rotate(C, M, 90)), 17/40) [hidden]
ω = circle(O, A) [color=gray]
B = on(ω, 35)
W = arc_midpoint(A, B, C) [hidden]
U = reflect(W, O) [hidden]
r = dist(W, B) * dist(U, A) / dist(W, A)
D = intersect(ω, circle(U, r), same_side(C, line(O, M))) [label_angle=190, label_dist=17]
p = polygon(A, B, C, D)
ac = segment(A, C)
I = incenter(A, B, C) [color=teal]
J = incenter(A, D, C) [color=teal, label_angle=175]
v = circumcircle(B, I, J) [color=teal]
u = diameter_circle(A, C) [color=blue]
X = intersect(u, line(I, B), near(B)) [color=blue, label_angle=16]
Y = intersect(u, line(J, D), near(D)) [color=blue, label_angle=260]
ib = segment(I, B)
jd = segment(J, D)
dy = segment(D, Y) [dash=dashed]
xy = segment(X, Y) [color=purple, width=2]

claim equal(reflect(X, line(A, C)), Y)
