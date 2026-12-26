@version 2
@writeup "## Malaysian IMO TST 2025 P8\n\nLet $ABC$ be an equilateral triangle, and $P$ is a point on its incircle. Let $\\omega_a$ be the circle tangent to $AB$ passing through $P$ and $A$. Similarly, let $\\omega_b$ be the circle tangent to $BC$ passing through $P$ and $B$, and $\\omega_c$ be the circle tangent to $CA$ passing through $P$ and $C$.\n\nProve that the circles $\\omega_a$, $\\omega_b$, $\\omega_c$ has a common tangent line.\n"
@title "Malaysian IMO TST 2025 P8"
# Three circles through a point of the incircle
# Source: https://artofproblemsolving.com/community/c4305847
# Day 3, March 5, 2025. Proposed by Ivan Chan Kai Chin.

B = (-4, 0)
C = (4, 0)
A = rotate(C, B, 60)
abc = polygon(A, B, C)
ι = incircle(A, B, C) [color=gray]
I = center(ι) [hidden]
P = on(ι, -11) [label_angle=65, label_dist=14]
O_a = intersect(perp(A, line(A, B)), perp_bisector(A, P)) [hidden]
O_b = intersect(perp(B, line(B, C)), perp_bisector(B, P)) [hidden]
O_c = intersect(perp(C, line(C, A)), perp_bisector(C, P)) [hidden]
ω_a = circle(O_a, A) [color=blue]
ω_b = circle(O_b, B) [color=teal]
ω_c = circle(O_c, C) [color=purple]
nameA = text(on(ω_a, 106), "ω_a") [color=blue, label_angle=106, label_dist=12]
nameB = text(on(ω_b, 146), "ω_b") [color=teal, label_angle=146, label_dist=10]
nameC = text(on(ω_c, -48), "ω_c") [color=purple, label_angle=312, label_dist=10]
