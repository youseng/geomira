@version 2
@writeup "## Malaysian APMO Camp Selection Test 2026 P1\n\nLet $\\omega_1,\\omega_2$ be two circles that meet at $A$ and $B$, and suppose $O$ is the center of $\\omega_1$. Let $X$ lie on $\\omega_2$ such that $OX$ is tangent to $\\omega_2$, and let $C$ be the reflection of $B$ in line $OX$. Let $D$ be a point on $\\omega_1$, and suppose $AD$ meets $\\omega_2$ again at $Y$. Prove that if $Z$ is the projection of $Y$ to line $CD$, then $YB=YZ$.\n"
@title "Malaysian APMO Camp Selection Test 2026 P1"
# Reflection across a tangent to one of two circles
# Show centers to change the second centre. A also sets its radius. Require two crossings and O outside the second circle.
# Source: https://nghia71.github.io/contests/malaysia-tst-2026#p13
# APMO Camp Selection Test, February 8, 2026. The linked collection numbers this section from P1.

O = (0, 0)
ω_1 = circle(O, 4) [color=blue]
@layer centers [visible=false]
U = (3, 0) [layers=centers]
A = on(ω_1, 28.95502437185985)
ω_2 = circle(U, A) [color=teal]
B = intersect(ω_1, ω_2, other(A))
X = tangent_point(O, ω_2, orient(+))
ox = line(O, X)
C = reflect(B, ox)
bc = segment(B, C) [color=gray, dash=dashed]
D = on(ω_1, 65)
Y = intersect(line(A, D), ω_2, other(A))
ad = segment(A, D) [color=blue]
ay = segment(A, Y) [color=blue]
Z = foot(Y, C, D)
cd = segment(C, D)
dz = segment(D, Z)
yz = segment(Y, Z) [color=purple]
yb = segment(Y, B) [color=purple]
z = mark_right(Y, Z, D) [color=purple]
n_1 = text(rotate(B, O, -80), "ω_1") [color=blue, label_angle=248, label_dist=16]
n_2 = text(rotate(B, center(ω_2), 40), "ω_2") [color=teal, label_angle=325, label_dist=16]

claim YB = YZ
