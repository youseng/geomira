@version 2
@writeup "## Malaysian APMO Camp Selection Test 2026 P1\n\nLet $\\omega_1,\\omega_2$ be two circles that meet at $A$ and $B$, and suppose $O$ is the center of $\\omega_1$. Let $X$ lie on $\\omega_2$ such that $OX$ is tangent to $\\omega_2$, and let $C$ be the reflection of $B$ in line $OX$. Let $D$ be a point on $\\omega_1$, and suppose $AD$ meets $\\omega_2$ again at $Y$. Prove that if $Z$ is the projection of $Y$ to line $CD$, then $YB=YZ$.\n"
@title "Malaysian APMO Camp Selection Test 2026 P1 · Comparing a chord with a projection"
@layer centres [visible=false]
@layer reflect [visible=false]
@layer height [visible=false]
@layer midpoints [visible=false]
@layer chord [visible=false]
@layer finish [visible=false]
@view start [layers=main,-centres,-reflect,-height,-midpoints,-chord,-finish] [ask="Call the second centre J. Which two mirrors take B to A and to C? What can the angle between the mirrors tell us about AC?"] [note="The line OJ is the perpendicular bisector of the common chord AB and reflects B to A. The given reflection in OX takes B to C. Composing the two reflections takes A to C by a rotation about O. This makes AC a chord of the first circle with a known central turn."]
@view turn [layers=main,centres,reflect,-height,-midpoints,-chord,-finish] [ask="Write d = OJ, R = OA and r = JX. What is the sine of ∠JOX? How does doubling this turn give AC/(2R)?"] [note="Tangency gives a right triangle OXJ, so sin ∠JOX = r/d. The composition rotates through twice the angle between the mirrors. The chord formula therefore gives AC/(2R) = r/d. This is the fixed factor to look for at D."]
@view height [layers=main,centres,reflect,height,-midpoints,-chord,-finish] [ask="AC/(2R) = r/d. How does the distance from Y on AD to line CD give YZ = YD·r/d, even on extensions?"] [note="The distance is YD times the absolute sine of the angle between AD and CD. Since A,C,D are on the first circle, this sine equals AC/(2R) by the extended sine rule. It remains to compare YD with chord YB of the second circle."]
@view centres [layers=main,centres,-reflect,-height,midpoints,-chord,-finish] [ask="Drop perpendiculars from O,J to AD at U,V. Why are they the midpoints of AD,AY? How long is UV compared to DY?"] [note="A perpendicular from a centre to a chord bisects it, with the midpoint conclusion also true for a diameter. Thus the vector UV is half DY. But UV is also the projection of OJ onto AD. The common chord AB is perpendicular to OJ."]
@view project [layers=main,centres,-reflect,-height,midpoints,chord,-finish] [ask="Let θ = ∠DAB. Why does projection give DY = 2d sin θ? What is the matching chord formula in the second circle?"] [note="The length of the projection of OJ onto AD equals d sin θ, so DY = 2d sin θ. On the second circle chord YB has length 2r sin ∠YAB = 2r sin θ since AY and AD are collinear. Supplementary angles have equal sines."]
@view finish [layers=main,centres,-reflect,height,-midpoints,chord,finish] [ask="Combine DY = 2d sin θ and YB = 2r sin θ with the height formula. Did we need a particular choice of tangent from O?"] [note="The height is YZ = DY·r/d = 2r sin θ = YB. Both tangent choices give the same sine and chord length. If D = B and the projection line exists, Y = B = Z and both lengths are zero directly."]
# Reflection across a tangent to one of two circles
# Show centres to change the second centre. A also sets its radius. Require two crossings and O outside the second circle.
# Source: https://nghia71.github.io/contests/malaysia-tst-2026#p13
# APMO Camp Selection Test, February 8, 2026. The linked collection numbers this section from P1.

O = (0, 0)
ω_1 = circle(O, 4) [color=blue]
J = (3, 0) [color=orange, layers=centres]
A = on(ω_1, 28.95502437185985)
ω_2 = circle(J, A) [color=teal]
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
yb = segment(Y, B) [color=purple, layers=finish]
z = mark_right(Y, Z, D) [color=purple]
n_1 = text(rotate(B, O, -80), "ω_1") [color=blue, label_angle=248, label_dist=16]
n_2 = text(rotate(B, center(ω_2), 40), "ω_2") [color=teal, label_angle=325, label_dist=16]

oj = segment(O, J) [color=orange, width=2, layers=centres]
jx = segment(J, X) [color=orange, width=2, layers=centres]
r = mark_right(O, X, J) [color=orange, layers=centres]

oa = segment(O, A) [color=blue, layers=reflect]
ob = segment(O, B) [color=blue, layers=reflect]
oc = segment(O, C) [color=blue, layers=reflect]
ca = segment(C, A) [color=teal, width=2, layers=reflect]

yd = segment(Y, D) [color=orange, width=2, layers=height]
ydz = mark_angle(Y, D, Z) [color=orange, layers=height]

U = midpoint(A, D) [color=blue, layers=midpoints]
V = midpoint(A, Y) [color=teal, layers=midpoints]
ou = segment(O, U) [color=blue, width=2, layers=midpoints]
jv = segment(J, V) [color=teal, width=2, layers=midpoints]
uv = segment(U, V) [color=orange, width=2, layers=midpoints]

ab = segment(A, B) [color=orange, width=2, layers=chord]
dab = mark_angle(D, A, B) [color=blue, layers=chord]
