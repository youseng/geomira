@version 2
@writeup "## EGMO 2020 P5\n\nConsider the triangle $ABC$ with $\\angle BCA > 90^{\\circ}$. The circumcircle $\\Gamma$ of $ABC$ has radius $R$. There is a point $P$ in the interior of the line segment $AB$ such that $PB = PC$ and the length of $PA$ is $R$. The perpendicular bisector of $PB$ intersects $\\Gamma$ at the points $D$ and $E$.\n\nProve that $P$ is the incentre of triangle $CDE$.\n"
@title "EGMO 2020 P5 · A rhombus locates an arc midpoint"
@layer mirror [visible=false]
@layer diamond [visible=false]
@layer halves [visible=false]
@layer chords [visible=false]
@layer pair [visible=false]
@layer last [visible=false]
@view step_1 [layers=main,-mirror,-diamond,-halves,-chords,-pair,-last] [ask="Call the centre O. Since PB = PC, what does reflection in OP do to B and C?"] [note="Both O and P are equidistant from B and C, so OP is the perpendicular bisector of BC. They are distinct since O = P would make AB a diameter and ∠BCA a right angle. This reflection already exchanges B and C. Investigate the image W of A."]
@view step_2 [layers=main,mirror,-diamond,-halves,-chords,-pair,-last] [ask="If A reflects to W, why is P between C and W? Which four equal sides make a rhombus?"] [note="The order A,P,B reflects to W,P,C. Reflection also gives OW = OA = R and PW = PA = R. Thus APWO is a rhombus, and W is on Γ. In particular OW is parallel and equal to AP, with the same direction."]
@view step_3 [layers=main,mirror,diamond,-halves,-chords,-pair,-last] [ask="Let H and K be the midpoints of AB and PB. Why is HK = R/2, and what is the distance from O to DE?"] [note="Subtracting the midpoint positions gives HK = AP/2 = R/2, in the direction AB. The line through O and H is perpendicular to AB, as is DE through K. Therefore DE is at distance R/2 from O, on the side toward W."]
@view step_4 [layers=main,-mirror,diamond,halves,-chords,-pair,-last] [ask="The line OW meets DE at its midpoint J with OJ = R/2. Why is WD = WE = WP?"] [note="Since OW = R, J is also the midpoint of OW. Thus DE is its perpendicular bisector. Both D and E are equidistant from O and W, giving WD = OD = R = OE = WE. We already have WP = R."]
@view step_5 [layers=main,mirror,-diamond,-halves,chords,-pair,-last] [ask="W bisects the arc DE away from C. Where must the incentre I of CDE lie? How can we identify it by its distance from W?"] [note="To see the arc choice, P is opposite W across DE since K lies strictly between P and B, and C is beyond P from W. Equal chords WD and WE put W at the midpoint of the opposite arc. Hence CW is the internal bisector and I lies between C and W. The useful arc midpoint identity is WI = WD."]
@view step_6 [layers=main,-mirror,-diamond,-halves,chords,pair,-last] [ask="Write c,d,e for the angles of CDE. Why do ∠WDI and ∠WID both equal (c+d)/2?"] [note="As I is on the bisector at D, ∠WDI = ∠WDE + ∠EDI = c/2 + d/2. Here ∠WDE = ∠WCE by chord WE. Also ∠WID is the exterior angle of CID at I, equal to c/2 + d/2. Therefore WI = WD."]
@view step_7 [layers=main,-mirror,-diamond,-halves,chords,-pair,last] [ask="Now WI = WD = WP. Why is the equality enough to conclude I = P?"] [note="Both points are on the same ray from W toward C, so their distances from W determine them uniquely. Thus P is the incentre. The rhombus made the reflection useful twice, locating both the bisector and the required radius."]
# Two equal lengths and a perpendicular bisector

O = (0, 0) [color=blue, layers=mirror,diamond,chords]
Γ = circle(O, 5) [color=blue, label="Γ"]
R = radius(Γ)
A = on(Γ, 180)
B = on(Γ, 282)
P = homothety(B, A, R / dist(A, B))
C = reflect(B, line(O, P))
abc = polygon(A, B, C)
W = reflect(A, line(O, P)) [color=orange, layers=mirror,diamond,chords]
s = segment(P, C) [color=teal]
h = perp_bisector(P, B) [color=gray]
D = intersect(Γ, h, along(-))
E = intersect(Γ, h, other(D))
cde = polygon(C, D, E) [color=purple]

axis = line(O, P) [color=teal, dash=dashed, layers=mirror]
c_CW = segment(C, W) [color=orange, layers=mirror]

dia_AP = segment(A, P) [color=teal, layers=diamond]
dia_PW = segment(P, W) [color=teal, layers=diamond]
dia_WO = segment(W, O) [color=teal, layers=diamond]
dia_OA = segment(O, A) [color=teal, layers=diamond]

H = midpoint(A, B) [color=teal, layers=halves]
K = midpoint(P, B) [color=orange, layers=halves]
J = intersect(h, line(O, W)) [color=orange, layers=halves]
half_OH = segment(O, H) [color=orange, layers=halves]
half_HK = segment(H, K) [color=orange, layers=halves]
half_OJ = segment(O, J) [color=orange, layers=halves]
half_JK = segment(J, K) [color=orange, layers=halves]

ch_WD = segment(W, D) [color=orange, layers=chords]
ch_WE = segment(W, E) [color=orange, layers=chords]
ch_WP = segment(W, P) [color=orange, layers=chords]

tri_DP = segment(D, P) [color=teal, layers=pair]
tri_CP = segment(C, P) [color=teal, layers=pair]
tri_DE = segment(D, E) [color=teal, layers=pair]

bis_CP = segment(C, P) [color=purple, layers=last]
bis_DP = segment(D, P) [color=purple, layers=last]
bis_EP = segment(E, P) [color=purple, layers=last]
