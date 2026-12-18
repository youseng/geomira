@version 2
@writeup "## ISL 2006 G7\n\nIn a triangle $ABC$, let $M_a,M_b,M_c$ be respectively the midpoints of the sides $BC$, $CA$, $AB$ and $T_a,T_b,T_c$ be the midpoints of the arcs $BC$, $CA$, $AB$ of the circumcircle of $ABC$, not containing the opposite vertices. For $i\\in\\{a,b,c\\}$, let $\\omega_i$ be the circle with $M_iT_i$ as diameter. Let $p_i$ be the common external tangent to $\\omega_j$, $\\omega_k$ ($\\{i,j,k\\}=\\{a,b,c\\}$) such that $\\omega_i$ lies on the opposite side of $p_i$ than $\\omega_j$, $\\omega_k$ do.\n\nProve that the lines $p_a,p_b,p_c$ form a triangle similar to $ABC$ and find the ratio of similitude.\n"
@title "ISL 2006 G7"
# Three small diameter circles and their outer tangents

A = (-1, 6)
B = (-4, 0)
C = (4, 0)
abc = polygon(A, B, C)
w = circumcircle(A, B, C) [color=gray]
M_a = midpoint(B, C)
T_a = intersect(perp_bisector(B, C), w, opposite_side(A, line(B, C)))
ω_a = diameter_circle(M_a, T_a) [color=blue]
M_b = midpoint(C, A)
T_b = intersect(perp_bisector(C, A), w, opposite_side(B, line(C, A)))
ω_b = diameter_circle(M_b, T_b) [color=teal]
M_c = midpoint(A, B)
T_c = intersect(perp_bisector(A, B), w, opposite_side(C, line(A, B)))
ω_c = diameter_circle(M_c, T_c) [color=purple]
p_a = tangent(ω_b, ω_c, along(-), orient(+)) [color=blue]
p_b = tangent(ω_c, ω_a, along(-), orient(+)) [color=teal]
p_c = tangent(ω_a, ω_b, along(-), orient(+)) [color=purple]

claim similar(intersect(p_b, p_c), intersect(p_c, p_a), intersect(p_a, p_b), A, B, C)
