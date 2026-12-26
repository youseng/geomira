@version 2
@writeup "## IGO 2025 Intermediate P3\n\nTriangle $ABC$ and its circumcircle $\\omega$ are given. Point $T$ is the midpoint of arc $BC$ of circle $\\omega$ (The arc that doesn’t include $A$). Line $BT$ intersects the external angle bisector of angle $BAC$ at point $P$. $H$ is the foot of the perpendicular line from $A$ onto the line tangent to $\\omega$ at $T$ and $M$ is the midpoint of segment $AP$. Prove that $\\angle{AHM}=\\angle{ACP}$.\n"
@title "IGO 2025 Intermediate P3 · Reflect the chord across the tangent"
@layer mirror [visible=false]
@layer companion [visible=false]
@layer angles [visible=false]
@layer disc [visible=false]
@layer finish [visible=false]
@view read [layers=main,-mirror,-companion,-angles,-disc,-finish] [ask="Let A′ be the reflection of A in the tangent at T. What does that make H in triangle AA′P? How can M help?"] [note="H is the midpoint of AA′, and M is the midpoint of AP. Hence the vector HM equals half the vector A′P. Also HA points along A′A. We have converted ∠AHM into ∠AA′P."]
@view mid [layers=main,mirror,-companion,-angles,-disc,-finish] [ask="Now ∠AHM=∠AA′P. To compare this with ∠ACP, what circle would we like? What if we also reflect C?"] [note="We want A,A′,C,P on a circle. Introduce C′, the reflection of C in the tangent. Any circle through C and C′ has its centre on the mirror, so if it passes through A it also passes through A′."]
@view reflect [layers=main,mirror,companion,-angles,-disc,-finish] [ask="Since T is the arc midpoint, the tangent is parallel to BC. Where is C′ in relation to B and T?"] [note="The perpendicular bisector of BC passes through T and is perpendicular to the tangent. Reflection in that bisector takes B to C. Reflection in the tangent then gives C′. Together these form a half-turn about T, so T bisects BC′ and C′ lies on BP."]
@view chase [layers=main,-mirror,companion,angles,-disc,-finish] [ask="C′ lies on BT and AP⊥AT. Using directed angles modulo 180°, what is ∠C′PA in terms of the angle from BT to AT?"] [note="The external bisector AP is perpendicular to the internal bisector AT. Thus ∠C′PA=∠BTA+90° modulo 180°. The inscribed angles ∠BTA and ∠BCA are equal modulo 180°. Now use CC′⊥BC."]
@view cyclic [layers=main,-mirror,companion,angles,disc,-finish] [ask="So ∠C′PA=∠BCA+90°=∠C′CA modulo 180°. Which points are on the circle? Why does reflection preserve it?"] [note="It follows that P,A,C,C′ are concyclic. Here C′ cannot be P, since TC′=TC<TA by the chosen arc and every point of AP is at least TA from T. The centre lies on the perpendicular bisector of CC′, namely the tangent. Thus A′ is also on the circle."]
@view check [layers=main,mirror,companion,-angles,disc,finish] [ask="Now A′,A,C,P are concyclic. Why are C and A′ on the same side of AP? What equality follows from chord AP?"] [note="C and T lie on the same side because AT bisects the interior angle and AP is the external bisector. A′ is also on that side, since ray AA′ points along AH and makes an acute or zero angle with AT. Thus ∠AA′P=∠ACP as ordinary angles, and the midpoint step gives ∠AHM=∠ACP."]
# A tangent at the arc midpoint and an external angle bisector

A = (-3, 5)
B = (-4, 0)
C = (4, 0)
abc = polygon(A, B, C)
ω = circumcircle(A, B, C) [color=gray, label="ω"]
T = intersect(ω, perp_bisector(B, C), opposite_side(A, line(B, C)))
P = intersect(line(B, T), ext_bisector(B, A, C))
pt = segment(P, T) [color=blue]
ap = segment(A, P) [color=blue]
t = tangent(T, ω) [color=teal]
H = foot(A, t)
M = midpoint(A, P)
ah = segment(A, H) [color=teal]
r = mark_right(A, H, T)
hm = segment(H, M) [color=purple]
cp = segment(C, P) [color=purple]

A' = reflect(A, t) [color=orange, layers=mirror]
aa = segment(A, A') [color=orange, layers=mirror]
pa = segment(P, A') [color=orange, layers=mirror]
claim parallel(HM, A'P)
claim AH = HA'

C' = reflect(C, t) [color=teal, layers=companion]
cc = segment(C, C') [color=teal, layers=companion]
bc = line(B, T) [color=teal, layers=companion]
claim BT = TC'
claim collinear(B, T, C')

at = segment(A, T) [color=purple, layers=angles]
ct = segment(C, T) [color=purple, layers=angles]
claim perpendicular(AT, AP)

k = circumcircle(A, P, C) [color=purple, layers=disc]
claim on(C', k)
claim on(A', k)

claim angle(A, H, M) = angle(A, C, P)
