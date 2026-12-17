@version 2
@writeup "## ISL 2010 G7\n\nThree circular arcs $\\gamma_1$, $\\gamma_2$, and $\\gamma_3$ connect the points $A$ and $C$. These arcs lie in the same half-plane defined by line $AC$ in such a way that arc $\\gamma_2$ lies between the arcs $\\gamma_1$ and $\\gamma_3$. Point $B$ lies on the segment $AC$. Let $h_1$, $h_2$, and $h_3$ be three rays starting at $B$, lying in the same half-plane, $h_2$ being between $h_1$ and $h_3$. For $i,j=1,2,3$, denote by $V_{ij}$ the point of intersection of $h_i$ and $\\gamma_j$ (see the Figure below).\n\nDenote by $\\widehat{V_{ij}V_{kj}}\\widehat{V_{k\\ell}V_{i\\ell}}$ the curved quadrilateral, whose sides are the segments $V_{ij}V_{i\\ell}$, $V_{kj}V_{k\\ell}$ and arcs $V_{ij}V_{kj}$ and $V_{i\\ell}V_{k\\ell}$. We say that this quadrilateral is circumscribed if there exists a circle touching these two segments and two arcs.\n\nProve that if the curved quadrilaterals $\\widehat{V_{11}V_{21}}\\widehat{V_{22}V_{12}}$, $\\widehat{V_{12}V_{22}}\\widehat{V_{23}V_{13}}$, $\\widehat{V_{21}V_{31}}\\widehat{V_{32}V_{22}}$ are circumscribed, then the curved quadrilateral $\\widehat{V_{22}V_{32}}\\widehat{V_{33}V_{23}}$ is circumscribed, too.\n"
@title "ISL 2010 G7"
# Three rays and three circular arcs

A = (-6, 0)
C = (6, 0)
B = on(segment(A, C), 2/5)
ac = segment(A, C)
γ_1 = arc(A, (0, 1.5), C) [color=blue, label="γ_1"]
T_1 = reflect(C, line(B, translate((-2, 7), A, B))) [hidden]
h_1 = ray(B, T_1) [color=gray, label="h_1"]
γ_2 = arc(A, (0, 3), C) [color=blue, label="γ_2"]
T_2 = reflect(C, line(B, translate((2, 7), A, B))) [hidden]
h_2 = ray(B, T_2) [color=gray, label="h_2"]
γ_3 = arc(A, (0, 6), C) [color=blue, label="γ_3"]
T_3 = reflect(C, line(B, translate((10, 7), A, B))) [hidden]
h_3 = ray(B, T_3) [color=gray, label="h_3"]
V_11 = intersect(h_1, γ_1, near(B)) [label="V_{11}"]
V_12 = intersect(h_1, γ_2, near(B)) [label="V_{12}"]
V_13 = intersect(h_1, γ_3, near(B)) [label="V_{13}"]
V_21 = intersect(h_2, γ_1, near(B)) [label="V_{21}"]
V_22 = intersect(h_2, γ_2, near(B)) [label="V_{22}"]
V_23 = intersect(h_2, γ_3, near(B)) [label="V_{23}"]
V_31 = intersect(h_3, γ_1, near(B)) [label="V_{31}"]
V_32 = intersect(h_3, γ_2, near(B)) [label="V_{32}"]
V_33 = intersect(h_3, γ_3, near(B)) [label="V_{33}"]
# The three centres are numerical placements. Recheck the contacts after dragging.
# Move O_1 such that dist(O_1, h_1) = dist(O_1, h_2) and dist(O_1, center(γ_1)) = radius(γ_1) + radius(w_1) and dist(O_1, center(γ_2)) = radius(γ_2) - radius(w_1)
O_1 = (-1.62543324760171, 2.10214075285549) [hidden]
w_1 = circle(O_1, dist(O_1, h_1)) [color=teal]
# Move O_2 such that dist(O_2, h_2) = dist(O_2, h_3) and dist(O_2, center(γ_1)) = radius(γ_1) + radius(w_2) and dist(O_2, center(γ_2)) = radius(γ_2) - radius(w_2)
O_2 = (-0.14249476363148, 2.24887189506218) [hidden]
w_2 = circle(O_2, dist(O_2, h_2)) [color=teal]
# Move O_3 such that dist(O_3, h_1) = dist(O_3, h_2) and dist(O_3, center(γ_2)) = radius(γ_2) + radius(w_3) and dist(O_3, center(γ_3)) = radius(γ_3) - radius(w_3)
O_3 = (-2.03871951714394, 4.14426114353476) [hidden]
w_3 = circle(O_3, dist(O_3, h_1)) [color=teal]
