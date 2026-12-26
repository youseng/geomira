@version 2
@writeup "## JBMO 2021 P3\n\nLet $ABC$ be an acute scalene triangle with circumcenter $O$. Let $D$ be the foot of the altitude from $A$ to the side $BC$. The lines $BC$ and $AO$ intersect at $E$. Let $s$ be the line through $E$ perpendicular to $AO$. The line $s$ intersects $AB$ and $AC$ at $K$ and $L$, respectively. Denote by $\\omega$ the circumcircle of triangle $AKL$. Line $AD$ intersects $\\omega$ again at $X$.\n\nProve that $\\omega$ and the circumcircles of triangles $ABC$ and $DEX$ have a common point.\n"
@title "JBMO 2021 P3 · The antipode and three equal products"
@layer antipode [visible=false]
@layer ring [visible=false]
@layer diameter [visible=false]
@layer pair [visible=false]
@layer last [visible=false]
@view step_1 [layers=main,-antipode,-ring,-diameter,-pair,-last] [ask="Let P be the point opposite A on the circumcircle of ABC. Which two right triangles compare AP·AE and AB·AK?"] [note="E lies between A and P because the circumcentre is inside ABC. We have ∠AEK = 90° by construction and ∠ABP = 90° by the diameter. The triangles AEK and ABP share the angle at A, hence AE/AB = AK/AP. This gives AP·AE = AB·AK."]
@view step_2 [layers=main,antipode,-ring,-diameter,-pair,-last] [ask="The other side likewise gives AP·AE = AC·AL. What do the equal products along AB and AC imply?"] [note="The positive products AB·AK = AC·AL place B,K,C,L on one circle by the converse secant theorem. The points lie on the stated rays because AB and AC make acute angles with AO. Neither K = B nor L = C is possible, since otherwise KL = BC and AO ⟂ BC, forcing AB = AC."]
@view step_3 [layers=main,antipode,ring,-diameter,-pair,-last] [ask="We want AX to be a diameter of ω. How do the two circles give ∠AXL = ∠BCL modulo 180°?"] [note="Since A,K,L,X are on ω, ∠AXL = ∠AKL. As A,B,K are collinear this equals ∠BKL, which equals ∠BCL on the new circle. Now use the fact that AX is perpendicular to BC."]
@view step_4 [layers=main,-antipode,ring,diameter,-pair,-last] [ask="The same turn takes AX to XL and BC to AC. Why does that make AX a diameter, and what does it say about KX?"] [note="Perpendicular initial directions give perpendicular final directions. Thus XL ⟂ AC and ∠ALX = 90°. Consequently AX is a diameter of ω, and ∠AKX = 90° as well."]
@view step_5 [layers=main,-antipode,-ring,diameter,pair,-last] [ask="With KX ⟂ AB and AD ⟂ BC, which similarity gives AX·AD = AB·AK?"] [note="The right triangles AKX and ADB have the same angle at A. Thus AK/AD = AX/AB and AX·AD = AB·AK = AP·AE. Both X and K are on the same rays from A as D and B respectively, since ∠KAD is acute and KX ⟂ AK."]
@view step_6 [layers=main,antipode,-ring,-diameter,pair,last] [ask="Now AX·AD = AP·AE. Why does this put P on both remaining circles?"] [note="The converse secant theorem gives D,E,P,X concyclic. As ∠EDX = 90°, the chord EX is a diameter and ∠EPX = 90°. Since E,P,A are collinear, ∠APX = 90° too. Thus P lies on the circle with diameter AX, namely ω, and is on all three circles."]
# A perpendicular to AO and three circumcircles

A = (-1.5, 5.2)
B = (-4, 0)
C = (4, 0)
abc = polygon(A, B, C)
O = circumcenter(A, B, C)
D = foot(A, B, C)
E = intersect(line(B, C), line(A, O))
e = segment(A, E) [color=gray]
s = perp(E, line(A, O)) [color=purple, label="s", label_angle=265, label_dist=30]
K = intersect(s, line(A, B))
L = intersect(s, line(A, C))
b = segment(B, K)
ω = circumcircle(A, K, L) [color=blue, label="ω"]
X = intersect(line(A, D), ω, other(A))
h = segment(A, X)
u = circumcircle(A, B, C) [color=gray]
v = circumcircle(D, E, X) [color=teal, layers=last]
P = reflect(A, O) [color=orange, layers=antipode,last]

anti_AP = segment(A, P) [color=orange, layers=antipode]
anti_PB = segment(P, B) [color=orange, layers=antipode]
anti_PC = segment(P, C) [color=orange, layers=antipode]
r_ABP = mark_right(A, B, P) [color=teal, layers=antipode]
r_ACP = mark_right(A, C, P) [color=teal, layers=antipode]

link = circumcircle(B, C, L) [color=orange, layers=ring]

main_LX = segment(L, X) [color=purple, layers=diameter]
main_KX = segment(K, X) [color=purple, layers=diameter]
r_ALX = mark_right(A, L, X) [color=teal, layers=diameter]
r_AKX = mark_right(A, K, X) [color=teal, layers=diameter]

prod_AB = segment(A, B) [color=teal, layers=pair]
prod_AD = segment(A, D) [color=teal, layers=pair]
prod_AX = segment(A, X) [color=teal, layers=pair]

goal_XP = segment(X, P) [color=purple, layers=last]
goal_PE = segment(P, E) [color=purple, layers=last]
r_EPX = mark_right(E, P, X) [color=teal, layers=last]
