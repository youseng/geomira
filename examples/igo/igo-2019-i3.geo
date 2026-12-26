@version 2
@writeup "## IGO 2019 Intermediate P3\n\nThree circles $\\omega_1$, $\\omega_2$ and $\\omega_3$ pass through one common point, say $P$. The tangent line to $\\omega_1$ at $P$ intersects $\\omega_2$ and $\\omega_3$ for the second time at points $P_{1,2}$ and $P_{1,3}$, respectively. Points $P_{2,1}$, $P_{2,3}$, $P_{3,1}$ and $P_{3,2}$ are similarly defined. Prove that the perpendicular bisector of segments $P_{1,2}P_{1,3}$, $P_{2,1}P_{2,3}$ and $P_{3,1}P_{3,2}$ are concurrent.\n"
@title "IGO 2019 Intermediate P3"
# Tangents at a point common to three circles

# Show centres in Layers to change the circles independently.
@layer centres [visible=false]
P = (0, 0) [label_angle=70, label_dist=15]
O_1 = (0, 3) [layers=centres]
O_2 = (-3, -1) [layers=centres]
O_3 = (2, -2.8) [layers=centres]
ω_1 = circle(O_1, P) [color=blue, label="ω_1"]
ω_2 = circle(O_2, P) [color=teal, label="ω_2", label_angle=120, label_dist=31]
ω_3 = circle(O_3, P) [color=purple, label="ω_3", label_angle=205, label_dist=7]
t_1 = tangent(P, ω_1) [color=blue, dash=dashed]
t_2 = tangent(P, ω_2) [color=teal, dash=dashed]
t_3 = tangent(P, ω_3) [color=purple, dash=dashed]
P_12 = intersect(t_1, ω_2, other(P)) [label="P_{1,2}"]
P_13 = intersect(t_1, ω_3, other(P)) [label="P_{1,3}"]
P_21 = intersect(t_2, ω_1, other(P)) [label="P_{2,1}", label_angle=150]
P_23 = intersect(t_2, ω_3, other(P)) [label="P_{2,3}"]
P_31 = intersect(t_3, ω_1, other(P)) [label="P_{3,1}"]
P_32 = intersect(t_3, ω_2, other(P)) [label="P_{3,2}", label_angle=270, label_dist=11]
u = perp_bisector(P_12, P_13)
v = perp_bisector(P_21, P_23)
w = perp_bisector(P_31, P_32)

claim concurrent(u, v, w)
