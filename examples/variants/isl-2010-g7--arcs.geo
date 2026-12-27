@version 2
@writeup "## ISL 2010 G7\n\nThree circular arcs $\\gamma_1$, $\\gamma_2$, and $\\gamma_3$ connect the points $A$ and $C$. These arcs lie in the same half-plane defined by line $AC$ in such a way that arc $\\gamma_2$ lies between the arcs $\\gamma_1$ and $\\gamma_3$. Point $B$ lies on the segment $AC$. Let $h_1$, $h_2$, and $h_3$ be three rays starting at $B$, lying in the same half-plane, $h_2$ being between $h_1$ and $h_3$. For $i,j=1,2,3$, denote by $V_{ij}$ the point of intersection of $h_i$ and $\\gamma_j$ (see the Figure below).\n\nDenote by $\\widehat{V_{ij}V_{kj}}\\widehat{V_{k\\ell}V_{i\\ell}}$ the curved quadrilateral, whose sides are the segments $V_{ij}V_{i\\ell}$, $V_{kj}V_{k\\ell}$ and arcs $V_{ij}V_{kj}$ and $V_{i\\ell}V_{k\\ell}$. We say that this quadrilateral is circumscribed if there exists a circle touching these two segments and two arcs.\n\nProve that if the curved quadrilaterals $\\widehat{V_{11}V_{21}}\\widehat{V_{22}V_{12}}$, $\\widehat{V_{12}V_{22}}\\widehat{V_{23}V_{13}}$, $\\widehat{V_{21}V_{31}}\\widehat{V_{32}V_{22}}$ are circumscribed, then the curved quadrilateral $\\widehat{V_{22}V_{32}}\\widehat{V_{33}V_{23}}$ is circumscribed, too.\n"
@title "ISL 2010 G7"
# Variable arcs and rays
# Slide T along ray NS, excluding N and S. Keep B inside AC.

A = (-6, 0)
C = (6, 0)
B = on(segment(A, C), 2/5)
ac = segment(A, C)
# S controls the middle arc height, T the third height and Y the central direction.
# Use B in open AC, S and Y strictly on their rays, and T distinct from N and S.
# For either arc order, the heights have common ratio ρ. Half-angle tangents of the rays have ratio 1/ρ.
N = midpoint(A, C) [hidden]
S = on(ray(N, rotate(C, N, 90)), 1/2) [color=gray]
T = on(ray(N, S), 2) [color=gray]
Y = on(ray(B, rotate(C, B, 90)), 7/8) [color=gray]
ρ = dist(N, T)/dist(N, S)
γ_1 = arc(A, divide(N, S, 1/ρ), C) [color=blue, label="γ_1"]
γ_2 = arc(A, S, C) [color=blue, label="γ_2"]
γ_3 = arc(A, T, C) [color=blue, label="γ_3"]
h_1 = reflect(ray(B, C), line(B, translate(C, B, divide(B, Y, ρ)))) [color=gray, label="h_1"]
h_2 = reflect(ray(B, C), line(B, translate(C, B, Y))) [color=gray, label="h_2"]
h_3 = reflect(ray(B, C), line(B, translate(C, B, divide(B, Y, 1/ρ)))) [color=gray, label="h_3", label_angle=0, label_dist=9]
V_11 = intersect(h_1, γ_1, near(B)) [label="V_{11}"]
V_12 = intersect(h_1, γ_2, near(B)) [label="V_{12}"]
V_13 = intersect(h_1, γ_3, near(B)) [label="V_{13}"]
V_21 = intersect(h_2, γ_1, near(B)) [label="V_{21}", label_angle=75, label_dist=7]
V_22 = intersect(h_2, γ_2, near(B)) [label="V_{22}", label_angle=75, label_dist=9]
V_23 = intersect(h_2, γ_3, near(B)) [label="V_{23}", label_angle=75, label_dist=9]
V_31 = intersect(h_3, γ_1, near(B)) [label="V_{31}"]
V_32 = intersect(h_3, γ_2, near(B)) [label="V_{32}"]
V_33 = intersect(h_3, γ_3, near(B)) [label="V_{33}"]
# Foci are the two supporting circle centres. The sum of distances is the sum of radii.
e = ellipse(center(γ_1), center(γ_2), A) [hidden]
f = ellipse(center(γ_2), center(γ_3), A) [hidden]
p = bisector(V_11, B, V_21) [hidden]
q = bisector(V_21, B, V_31) [hidden]
O_1 = intersect(e, p, same_side(S, line(A, C))) [hidden]
O_2 = intersect(e, q, same_side(S, line(A, C))) [hidden]
O_3 = intersect(f, p, same_side(S, line(A, C))) [hidden]
w_1 = circle(O_1, dist(O_1, h_1)) [color=teal]
w_2 = circle(O_2, dist(O_2, h_2)) [color=teal]
w_3 = circle(O_3, dist(O_3, h_1)) [color=teal]
