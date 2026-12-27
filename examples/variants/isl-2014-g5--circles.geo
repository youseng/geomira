@version 2
@writeup "## ISL 2014 G5\n\nLet $ABCD$ be a convex quadrilateral with $\\angle B=\\angle D=90^\\circ$. Point $H$ is the foot of the perpendicular from $A$ to $BD$. The points $S$ and $T$ are chosen on the sides $AB$ and $AD$, respectively, in such a way that $H$ lies inside triangle $SCT$ and $\\angle SHC-\\angle BSC=90^\\circ$, $\\angle THC-\\angle DTC=90^\\circ$.\n\nProve that the circumcircle of triangle $SHT$ is tangent to the line $BD$.\n"
@title "ISL 2014 G5"
# Two circle cuts
# Keep S on AB and T on AD with H strictly inside SCT. Check both angle differences.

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

claim ∠SHC - ∠BSC = 90°
claim ∠THC - ∠DTC = 90°
claim tangent(u, BD)
