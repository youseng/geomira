@version 2
@writeup "## ISL 2012 G4\n\nLet $ABC$ be a triangle with $AB\\ne AC$ and circumcenter $O$. The bisector of $\\angle BAC$ intersects $BC$ at $D$. Let $E$ be the reflection of $D$ with respect to the midpoint of $BC$. The lines through $D$ and $E$ perpendicular to $BC$ intersect the lines $AO$ and $AD$ at $X$ and $Y$ respectively.\n\nProve that the quadrilateral $BXCY$ is cyclic.\n"
@title "ISL 2012 G4 · A mirror through the arc midpoint"
@layer given [visible=true]
@layer mirror [visible=false]
@layer base [visible=false]
@layer trial [visible=false]
@layer radii [visible=false]
@layer product [visible=false]
@layer finish [visible=false]
@view step_1 [layers=main,given,-mirror,-base,-trial,-radii,-product,-finish] [ask="A circle through B and C always has a symmetry axis. Where does the reflection of Y in that axis land?"] [note="The perpendicular bisector of BC passes through O and swaps B with C, D with E. Call the reflection of Y in this axis Z. It lies on the perpendicular through D, hence on XD. If we get B,X,C,Z on one circle, its symmetry puts Y there too."]
@view step_2 [layers=main,given,mirror,-base,-trial,-radii,-product,-finish] [ask="Z lies on XD. If B,X,C,Z were cyclic, what product would XD·DZ equal? Which known circle gives that product?"] [note="Intersecting chords suggest BD·DC. Extend AD to meet the circumcircle of ABC again at P. Because AD bisects ∠BAC, P is the midpoint of the arc BC away from A, so P lies on the symmetry axis. Power on this circle gives BD·DC = AD·DP."]
@view step_3 [layers=main,given,mirror,base,-trial,-radii,-product,-finish] [ask="We have BD·DC = AD·DP. Which four points should lie on a second circle to transfer this product onto XD?"] [note="Aim for A,P,X,Z cyclic. Consider (APZ). Since D lies strictly between A and P, it is inside this circle. Let U be its second intersection with DZ. The goal is now to show that AU coincides with AO, which will identify U with X."]
@view step_4 [layers=main,-given,mirror,base,trial,-radii,-product,-finish] [ask="On (APZ), ∠UAP = ∠UZP. Why is ∠UZP the turn from AP to OP?"] [note="Use directed angles modulo 180°. The line ZU is parallel to OP. Reflection in OP fixes P and swaps Z,Y, so it turns the angle from OP to ZP into the angle from YP to OP with the order reversed. Therefore ∠UZP = (YP,OP) = (AP,OP), since Y,A,P are collinear."]
@view step_5 [layers=main,-given,mirror,base,trial,radii,-product,-finish] [ask="Why does OA = OP now identify U with X?"] [note="In isosceles AOP, the turn from AP to OP equals ∠OAP. Thus ∠UAP = ∠OAP, so AU and AO coincide as lines. Both U and X are also on the perpendicular through D, hence U = X. This gives the intended cyclicity A,P,X,Z."]
@view step_6 [layers=main,-given,mirror,base,-trial,-radii,product,-finish] [ask="D lies on chords AP and XZ. How do the two power products return us to B,X,C,Z?"] [note="Intersecting chords on (APXZ) and then on (ABPC) give XD·DZ = AD·DP = BD·DC. Both segments pass through D internally, so the converse intersecting chords theorem gives cyclic B,X,C,Z."]
@view step_7 [layers=main,-given,mirror,-base,-trial,-radii,-product,finish] [ask="The circle through B,X,C contains Z. Why can we replace Z by Y even though X may move under reflection?"] [note="The center of any circle through B,C is on their perpendicular bisector. Reflection in this line preserves the entire circle. It sends Z to Y, so Y belongs to that same circle, giving cyclic BXCY. Only the circle as a whole had to be symmetric."]
# Perpendiculars through reflected base points

A = (-3.5, 4.5)
B = (-4, 0)
C = (4, 0)
abc = polygon(A, B, C)
O = circumcenter(A, B, C) [label_angle=335, label_dist=7]
D = intersect(bisector(B, A, C), line(B, C)) [label_angle=205, label_dist=7]
E = reflect(D, midpoint(B, C))
X = intersect(perp(D, line(B, C)), line(A, O)) [layers=given,product,finish]
Y = intersect(perp(E, line(B, C)), line(A, D))
s_1 = segment(A, X) [color=gray, layers=given,product,finish]
s_2 = segment(A, O) [color=gray]
s_3 = segment(A, Y) [color=gray]
s_4 = segment(D, X) [color=teal, layers=given,product,finish]
s_5 = segment(E, Y) [color=teal]
q = polygon(B, X, C, Y) [color=blue, layers=finish]

mirrorBC = perp_bisector(B, C) [color=purple, layers=mirror]
Z = reflect(Y, mirrorBC) [color=purple, layers=mirror]
yz = segment(Y, Z) [color=purple, dash=dashed, layers=mirror]
dz = segment(D, Z) [color=purple, layers=mirror]

gamma = circumcircle(A, B, C) [color=blue, layers=base]
P = intersect(line(A, D), gamma, other(A)) [color=orange, label_angle=205, label_dist=8, layers=base]
bp = segment(B, P) [color=blue, layers=base]
cp = segment(C, P) [color=blue, layers=base]

trialRing = circumcircle(A, P, Z) [color=orange, layers=trial]
U = intersect(trialRing, line(D, Z), other(Z)) [color=teal, layers=trial]
au = segment(A, U) [color=teal, layers=trial]
uz = segment(U, Z) [color=teal, layers=trial]
zp = segment(Z, P) [color=orange, layers=trial]

c_OA = segment(O, A) [color=orange, layers=radii]
c_OP = segment(O, P) [color=orange, layers=radii]

middleRing = circumcircle(A, P, Z) [color=orange, layers=product]
xz = segment(X, Z) [color=purple, layers=product]

lastRing = circumcircle(B, X, C) [color=blue, layers=finish]
