@version 2
@writeup "## Malaysian IMO TST 2024 P6\n\nLet $\\omega_1$, $\\omega_2$, $\\omega_3$ are three externally tangent circles, with $\\omega_1$ and $\\omega_2$ tangent at $A$. Choose points $B$ and $C$ on $\\omega_1$ so that lines $AB$ and $AC$ are tangent to $\\omega_3$. Suppose the line $BC$ intersect $\\omega_3$ at two distinct points, and $X$ is the intersection further away to $B$ and $C$ than the other one.\n\nProve that one of the tangent lines of $\\omega_2$ passing through $X$, is also tangent to an excircle of triangle $ABC$.\n"
@title "Malaysian IMO TST 2024 P6"
# A secant and two tangents to the third circle
# Show radii to vary O₂ and R. Keep two distinct secant cuts. Check that the same point is farther from both B and C.
# Source: https://artofproblemsolving.com/community/c6h3305274p30506442
# Day 2, April 14, 2024. Proposed by Ivan Chan Kai Chin.

A = (0, 0)
@layer radii [visible=false]
O_1 = (-3, 0) [layers=radii]
O_2 = on(ray(A, reflect(O_1, A)), 1.4) [layers=radii]
R = on(ray(O_1, rotate(A, O_1, 90)), 3.3) [color=orange, layers=radii]
ω_1 = circle(O_1, A) [color=blue]
ω_2 = circle(O_2, A) [color=teal]
r = dist(O_1, R)
w = circle(O_1, radius(ω_1) + r) [hidden]
v = circle(O_2, radius(ω_2) + r) [hidden]
O_3 = intersect(w, v, orient(+)) [hidden]
ω_3 = circle(O_3, r) [color=purple]
name1 = text(on(ω_1, 210), "ω_1") [color=blue, label_angle=210, label_dist=14]
name2 = text(on(ω_2, 260), "ω_2") [color=teal, label_angle=260, label_dist=14]
name3 = text(on(ω_3, 40), "ω_3") [color=purple, label_angle=40, label_dist=14]

T = tangent_point(A, ω_3, orient(+)) [hidden]
U = tangent_point(A, ω_3, orient(-)) [hidden]
ab = line(A, T)
ac = line(A, U)
B = intersect(ω_1, ab, other(A)) [label_angle=247, label_dist=10]
C = intersect(ω_1, ac, other(A)) [label_angle=142, label_dist=10]
bc = line(B, C)
X = intersect(bc, ω_3, far_from(B)) [color=purple]
Y = intersect(bc, ω_3, other(X)) [hidden]

Z = intersect(bc, ω_3, far_from(C)) [hidden]
claim X = Z
