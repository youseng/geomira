@version 2
@writeup "## China TST 2018 P13\n\nLet $\\omega_1,\\omega_2$ be two non-intersecting circles, with circumcenters $O_1,O_2$ respectively, and radii $r_1,r_2$ respectively where $r_1 < r_2$. Let $AB,XY$ be the two internal common tangents of $\\omega_1,\\omega_2$, where $A,X$ lie on $\\omega_1$, $B,Y$ lie on $\\omega_2$. The circle with diameter $AB$ meets $\\omega_1,\\omega_2$ at $P$ and $Q$ respectively. If \n\n$$\\angle AO_1P+\\angle BO_2Q=180^{\\circ},$$\n\nfind the value of $\\frac{PX}{QY}$ (in terms of $r_1,r_2$).\n"
@title "China TST 2018 P13"
# Two internal common tangents and a circle on a diameter
# Source: https://artofproblemsolving.com/community/c6h1615925p10102012
# Test 3, Day 1, Problem 1.

# Slide U beyond O₁ in parameter for any q greater than one. The radius ratio is q², and the opening has q² equal to 2.8 to display precision.

A = (-2, 0) [label_angle=270]
O_1 = (-3.3, 0.75) [color=blue]
@layer parameter [visible=false]
U = on(ray(O_1, reflect(A, O_1)), 0.6733200530681511) [color=purple, layers=parameter]
q = ratio(A, U, A, O_1)
B = homothety(rotate(O_1, A, -90), A, 2*q)
O_2 = homothety(translate(A, O_1, B), B, q*q) [color=teal]
ω_1 = circle(O_1, A) [color=blue, label="ω_1"]
ω_2 = circle(O_2, B) [color=teal, label="ω_2"]
X = reflect(A, line(O_1, O_2))
Y = reflect(B, line(O_1, O_2))
ab = segment(A, B)
xy = segment(X, Y)
u = diameter_circle(A, B) [color=purple]
P = intersect(u, ω_1, other(A)) [color=blue]
Q = intersect(u, ω_2, other(B)) [color=teal]
oa = segment(O_1, A) [color=blue, dash=dashed]
op = segment(O_1, P) [color=blue, dash=dashed]
ob = segment(O_2, B) [color=teal, dash=dashed]
oq = segment(O_2, Q) [color=teal, dash=dashed]
px = segment(P, X) [color=purple, width=2]
qy = segment(Q, Y) [color=purple, width=2]
m = mark_angle(A, O_1, P) [color=blue]
n = mark_angle(B, O_2, Q) [color=teal]
