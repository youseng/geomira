@version 2
@writeup "## IMO 2014 P3\n\nConvex quadrilateral $ABCD$ has $\\angle ABC = \\angle CDA = 90^\\circ$. Point $H$ is the foot of the perpendicular from $A$ to $BD$. Points $S$ and $T$ lie on sides $AB$ and $AD$, respectively, such that $H$ lies inside triangle $SCT$ and\n\n$$\n\\angle CHS - \\angle CSB = 90^\\circ, \\qquad \\angle THC - \\angle DTC = 90^\\circ.\n$$\n\nProve that line $BD$ is tangent to the circumcircle of triangle $TSH$.\n"
@title "IMO 2014 P3"
# Two angle differences in a right-angled quadrilateral

A = (-4, 0)
C = (4, 0)
w = diameter_circle(A, C) [hidden]
B = on(w, 66)
D = on(w, -76)
q = polygon(A, B, C, D)
H = foot(A, B, D) [label_angle=322, label_dist=21]
# Angle differences imply that the circles SHC and THC have centres on AB and AD.
# Recover their centres, then take the roots on the two actual sides. Require H inside SCT.
m = perp_bisector(H, C) [hidden]
K = intersect(m, line(A, B)) [hidden]
L = intersect(m, line(A, D)) [hidden]
S = intersect(segment(A, B), circle(K, H), near(A))
T = intersect(segment(A, D), circle(L, H), near(A))
s_1 = segment(A, H) [color=gray]
s_2 = segment(B, D) [color=gray]
s_3 = segment(H, C) [color=gray]
s_4 = segment(S, H) [color=gray]
s_5 = segment(T, H) [color=gray]
z = polygon(S, C, T) [color=teal]
u = circumcircle(S, H, T) [color=blue]
r_1 = mark_right(A, B, C)
r_2 = mark_right(A, D, C)
r_3 = mark_right(A, H, B)

claim ∠SHC - ∠BSC = 90°
claim ∠THC - ∠DTC = 90°
claim tangent(u, BD)
