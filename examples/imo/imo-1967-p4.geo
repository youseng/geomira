@version 2
@writeup "## IMO 1967 P4\n\nLet $A_0B_0C_0$ and $A_1B_1C_1$ be any two acute-angled triangles. Consider all triangles $ABC$ that are similar to $\\triangle A_1B_1C_1$ (so that vertices $A_1,B_1,C_1$ correspond to vertices $A,B,C$, respectively) and circumscribed about triangle $A_0B_0C_0$ (where $A_0$ lies on $BC$, $B_0$ on $CA$, and $C_0$ on $AB$). Of all such possible triangles, determine the one with maximum area, and construct it.\n"
@title "IMO 1967 P4"
# A family of similar triangles circumscribed about a triangle
# Slide the orange point along B₁C₁ for a full half-turn. Keep both given triangles acute and all three contacts on their sides.

@layer family
A_0 = (-3, -2)
B_0 = (-1, 1)
C_0 = (-4.7, 2.1)
A_1 = (5.6, 3.3)
B_1 = (3.3, -1) [label_angle=140]
C_1 = (8.7, -1.5)
p_0 = polygon(A_0, B_0, C_0) [color=blue]
p_1 = polygon(A_1, B_1, C_1) [color=teal]
U = on(segment(B_1, C_1), 26/45) [label="", color=orange, width=4, layers=family]
θ = 180*ratio(B_1, U, B_1, C_1) - 90
# Match the orientation of the contact triangle, even when a model triangle is reflected.
σ = cos(angle(C_0, A_0, rotate(B_0, A_0, 90)))/sin(angle(B_0, A_0, C_0))
a = parallel(A_0, rotate(line(B_1, C_1), B_1, θ)) [hidden]
b = rotate(parallel(B_0, a), B_0, -σ*angle(B_1, C_1, A_1)) [hidden]
c = rotate(parallel(C_0, a), C_0, σ*angle(A_1, B_1, C_1)) [hidden]
A = intersect(b, c) [layers=family]
B = intersect(c, a) [layers=family]
C = intersect(a, b) [label_angle=285, label_dist=14, layers=family]
p = polygon(A, B, C) [opacity=0.9, width=2, layers=family]

S = area(p)
claim on(A_0, segment(B, C))
claim on(B_0, segment(C, A))
claim on(C_0, segment(A, B))
