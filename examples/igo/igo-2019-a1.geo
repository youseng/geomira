@version 2
@writeup "## IGO 2019 Advanced P1\n\nCircles $\\omega_1$ and $\\omega_2$ intersect each other at points $A$ and $B$. Point $C$ lies on the tangent line from $A$ to $\\omega_1$ such that $\\angle ABC = 90^\\circ$. Arbitrary line $\\ell$ passes through $C$ and cuts $\\omega_2$ at points $P$ and $Q$. Lines $AP$ and $AQ$ cut $\\omega_1$ for the second time at points $X$ and $Z$ respectively. Let $Y$ be the foot of altitude from $A$ to $\\ell$. Prove that points $X, Y$ and $Z$ are collinear.\n"
@title "IGO 2019 Advanced P1"
# A secant through a point on a tangent

A = (0, 3)
B = (0, -3)
# Show centres in Layers to adjust the circles. Slide P to turn the secant.
@layer centres [visible=false]
O_1 = on(perp_bisector(A, B), 2/5) [layers=centres]
O_2 = on(perp_bisector(A, B), -1/3) [layers=centres]
ω_1 = circle(O_1, A) [color=blue, label="ω_1", label_angle=225, label_dist=6]
ω_2 = circle(O_2, A) [color=teal, label="ω_2"]
t = tangent(A, ω_1) [color=gray]
C = intersect(t, perp(B, line(A, B)))
ab = segment(A, B)
bc = segment(B, C)
r = mark_right(A, B, C)
P = on(ω_2, 135)
l = line(C, P) [color=teal, label="ℓ", label_angle=335, label_dist=20]
Q = intersect(l, ω_2, other(P))
ap = line(A, P) [color=gray]
aq = line(A, Q) [color=gray]
X = intersect(ap, ω_1, other(A))
Z = intersect(aq, ω_1, other(A))
Y = foot(A, l)
ay = segment(A, Y)
s = mark_right(A, Y, C)

claim collinear(X, Y, Z)
