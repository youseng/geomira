@version 2
@writeup "## ISL 2006 G7\n\nIn a triangle $ABC$, let $M_a,M_b,M_c$ be respectively the midpoints of the sides $BC$, $CA$, $AB$ and $T_a,T_b,T_c$ be the midpoints of the arcs $BC$, $CA$, $AB$ of the circumcircle of $ABC$, not containing the opposite vertices. For $i\\in\\{a,b,c\\}$, let $\\omega_i$ be the circle with $M_iT_i$ as diameter. Let $p_i$ be the common external tangent to $\\omega_j$, $\\omega_k$ ($\\{i,j,k\\}=\\{a,b,c\\}$) such that $\\omega_i$ lies on the opposite side of $p_i$ than $\\omega_j$, $\\omega_k$ do.\n\nProve that the lines $p_a,p_b,p_c$ form a triangle similar to $ABC$ and find the ratio of similitude.\n"
@title "ISL 2006 G7"
# Three small diameter circles and their outer tangents

A = (-1, 6)
B = (-4, 0)
C = (4, 0)
abc = polygon(A, B, C)
w = circumcircle(A, B, C) [color=gray]
M_A = midpoint(B, C) [label="M_a"]
T_A = intersect(perp_bisector(B, C), w, opposite_side(A, line(B, C))) [label="T_a"]
ω_a = diameter_circle(M_A, T_A) [color=blue]
M_B = midpoint(C, A) [label="M_b"]
T_B = intersect(perp_bisector(C, A), w, opposite_side(B, line(C, A))) [label="T_b"]
ω_b = diameter_circle(M_B, T_B) [color=teal]
M_C = midpoint(A, B) [label="M_c"]
T_C = intersect(perp_bisector(A, B), w, opposite_side(C, line(A, B))) [label="T_c"]
ω_c = diameter_circle(M_C, T_C) [color=purple]
p_a = tangent(ω_b, ω_c, along(-), orient(+)) [color=blue]
p_b = tangent(ω_c, ω_a, along(-), orient(+)) [color=teal]
p_c = tangent(ω_a, ω_b, along(-), orient(+)) [color=purple]
