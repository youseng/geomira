@version 2
@writeup "## IGO 2017 Advanced P4\n\nThree circles $\\omega_1,\\omega_2,\\omega_3$ are tangent to line $l$ at points $A,B,C$ ($B$ lies between $A,C$) and $\\omega_2$ is externally tangent to the other two. Let $X,Y$ be the intersection points of $\\omega_2$ with the other common external tangent of $\\omega_1,\\omega_3$. The perpendicular line through $B$ to $l$ meets $\\omega_2$ again at $Z$. Prove that the circle with diameter $AC$ touches $ZX,ZY$.\n"
@title "IGO 2017 Advanced P4"
# Two common external tangents and a diameter circle
# Keep B between A and C. Show centres to move O₂ along the open ray. Its endpoint gives a single crossing.

@layer centres [visible=false]
A = (-4, 0)
C = (4, 0) [label_angle=225]
l = line(A, C) [label="l"]
B = on(segment(A, C), 27/40)
u = diameter_circle(A, C) [color=purple]
# BU² = AB · BC. The other common tangent cuts the middle circle
# in two distinct points precisely when its radius is greater than BU/2.
U = intersect(perp(B, l), u, near(rotate(C, B, 90))) [hidden]
O_2 = on(ray(midpoint(B, U), U), 0.17427312790397242) [layers=centres]
r = dist(B, O_2)
ω_2 = circle(O_2, B) [color=teal, label="ω_2"]
k = 4 * r * r
O_1 = homothety(translate(A, B, O_2), A, dist(A, B) * dist(A, B) / k) [hidden]
O_3 = homothety(translate(C, B, O_2), C, dist(C, B) * dist(C, B) / k) [hidden]
ω_1 = circle(O_1, A) [color=blue, label="ω_1"]
ω_3 = circle(O_3, C) [color=blue, label="ω_3"]
t = tangent(ω_1, ω_3, along(-), far_from(A)) [color=gray]
X, Y = intersect(t, ω_2)
Z = reflect(B, O_2)
s = segment(B, Z) [color=teal]
m = mark_right(Z, B, A)
g = line(Z, X) [color=purple]
h = line(Z, Y) [color=purple]

claim tangent(g, u)
claim tangent(h, u)
