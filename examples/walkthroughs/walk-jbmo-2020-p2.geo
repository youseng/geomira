@version 2
@writeup "## JBMO 2020 P2\n\nLet $\\triangle ABC$ be a right-angled triangle with $\\angle BAC = 90^{\\circ}$ and let $E$ be the foot of the perpendicular from $A$ on $BC$. Let $Z \\ne A$ be a point on the line $AB$ with $AB = BZ$. Let $(c)$ be the circumcircle of the triangle $\\triangle AEZ$. Let $D$ be the second point of intersection of $(c)$ with $ZC$ and let $F$ be the antidiametric point of $D$ with respect to $(c)$. Let $P$ be the point of intersection of the lines $FE$ and $CZ$. If the tangent to $(c)$ at $Z$ meets $PA$ at $T$, prove that the points $T$, $E$, $B$, $Z$ are concyclic.\n"
@title "JBMO 2020 P2 · A second tangent and a second circle"
@layer angles [visible=false]
@layer ring [visible=false]
@layer projection [visible=false]
@layer centre [visible=false]
@layer tangents [visible=false]
@layer final [visible=false]
@view step_1 [layers=main,-angles,-ring,-projection,-centre,-tangents,-final] [ask="Try putting P on the desired circle first. What do the two right angles AEB and DEF say about ∠BEP?"] [note="Since BE ⟂ AE and EP ⟂ ED by diameter DF, the directed angle ∠BEP equals ∠AED modulo 180°. This is useful because A,E,D,Z already lie on one circle."]
@view step_2 [layers=main,angles,-ring,-projection,-centre,-tangents,-final] [ask="Now ∠BEP = ∠AED = ∠AZD. Why are B,E,P,Z concyclic?"] [note="The lines AZ and BZ coincide, as do ZD and ZP. Thus ∠BEP = ∠BZP, giving the circle. Next we will identify a diameter of this circle by finding a right angle at P."]
@view step_3 [layers=main,angles,ring,-projection,-centre,-tangents,-final] [ask="Power at C gives CP·CZ = CE·CB. What does the right triangle ABC tell us about that product?"] [note="The projection theorem gives CE·CB = CA². Both E and B lie on the same ray from C, so P and Z do as well. Since CP = CA²/CZ, P is exactly the foot of the altitude from A to the hypotenuse CZ of right triangle ACZ. Hence AP ⟂ CZ."]
@view step_4 [layers=main,-angles,-ring,projection,-centre,-tangents,-final] [ask="We have AP ⟂ CZ. To show AP is tangent to (c) at A, what should be parallel to CZ?"] [note="We need AO ∥ CZ, with O the centre of (c). As B bisects AZ, OB is perpendicular to AZ and parallel to AC. To find its length and direction, use the other perpendicular bisector, that of AE."]
@view step_5 [layers=main,-angles,-ring,projection,centre,-tangents,-final] [ask="Let K bisect AB. Why does the perpendicular bisector of AE pass through K and run parallel to BC?"] [note="The midpoint K of the hypotenuse in right triangle AEB is equidistant from A and E. Also BC ⟂ AE. Thus KO ∥ BC. Since KB = BA/2 and BO ∥ AC, similar triangles KBO and BAC give vector BO = −AC/2. Hence AO = AB − AC/2 = CZ/2 in vectors."]
@view step_6 [layers=main,-angles,-ring,-projection,centre,tangents,-final] [ask="Now PA and TZ are tangent at A and Z. Why is BT perpendicular to BZ?"] [note="The two tangent lengths from T are equal, so T is on the perpendicular bisector of AZ. Its midpoint is B. Thus ∠TBZ is a right angle. Since T lies on PA, ∠TPZ is also a right angle."]
@view step_7 [layers=main,-angles,ring,-projection,-centre,tangents,final] [ask="Two right angles put B and P on the circle with diameter TZ. How do we recover E?"] [note="The circle through B,P,Z already contains E. Since B,P,Z determine a unique circle, it is precisely the one with diameter TZ. Therefore T,E,B,Z are concyclic. The point P tied the original diameter DF to the final diameter TZ."]
# A diameter and a tangent at the reflected point

A = (0, 0)
B = (4, 0)
leg = perp(A, line(A, B)) [color=gray, dash=dashed]
C = on(leg, 59/40)
abc = polygon(A, B, C)
E = foot(A, B, C)
h = segment(A, E) [color=gray]
Z = homothety(A, B, -1) [label_angle=345]
z = segment(B, Z)
c = circumcircle(A, E, Z) [color=blue, label="c"]
D = intersect(c, line(Z, C), other(Z)) [label_angle=105]
d = segment(Z, C)
O = circumcenter(A, E, Z) [color=orange, layers=centre]
F = homothety(D, O, -1)
f = segment(D, F) [color=gray]
P = intersect(line(F, E), line(C, Z))
e = segment(F, P) [color=teal]
T = intersect(perp(Z, line(O, Z)), line(P, A)) [label_angle=90]
t = segment(Z, T) [color=purple]
p = segment(A, T) [color=purple]

link_BE = segment(B, E) [color=orange, layers=angles]
link_EP = segment(E, P) [color=orange, layers=angles]
link_ED = segment(E, D) [color=orange, layers=angles]
link_AE = segment(A, E) [color=orange, layers=angles]
r_AEB = mark_right(A, E, B) [color=teal, layers=angles]
r_DEF = mark_right(D, E, F) [color=teal, layers=angles]

target = circumcircle(B, P, Z) [color=teal, layers=ring]

foot_AP = segment(A, P) [color=teal, layers=projection]
foot_CZ = segment(C, Z) [color=teal, layers=projection]
r_APZ = mark_right(A, P, Z) [color=teal, layers=projection]

K = midpoint(A, B) [color=orange, layers=centre]
ctr_KO = segment(K, O) [color=orange, layers=centre]
ctr_BO = segment(B, O) [color=orange, layers=centre]
ctr_AO = segment(A, O) [color=orange, layers=centre]

tan_TA = segment(T, A) [color=purple, layers=tangents]
tan_TZ = segment(T, Z) [color=purple, layers=tangents]
tan_BT = segment(B, T) [color=purple, layers=tangents]

r_TBZ = mark_right(T, B, Z) [color=teal, layers=final]
r_TPZ = mark_right(T, P, Z) [color=teal, layers=final]
