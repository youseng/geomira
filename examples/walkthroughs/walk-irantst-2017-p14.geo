@version 2
@writeup "## Iran TST 2017 P14\n\nSuppose that $P$ is a point in the interior of quadrilateral $ABCD$ such that $$\\angle BPC=2\\angle BAC,\\qquad \\angle PCA=\\angle PAD,\\qquad \\angle PDA=\\angle PAC.$$\n\nProve that $$\\angle PBD=\\left|\\angle PCA-\\angle BCA\\right|.$$\n"
@title "Iran TST 2017 P14 · Use a spiral similarity and check the angle order"
@layer given [visible=true]
@layer diagonal [visible=false]
@layer pair [visible=false]
@layer image [visible=false]
@layer circular [visible=false]
@layer base [visible=false]
@layer other [visible=false]
@view start [layers=main,given,-diagonal,-pair,-image,-circular,-base,-other] [ask="Take ABCD in the usual convex order, counterclockwise. What do the last two angle conditions tell us about PCA and PAD?"] [note="Write θ = ∠BAC, α = ∠PCA, β = ∠PAC and γ = ∠BCA. Triangles PCA and PAD are similar, so PC·PD = PA² and ∠APC = ∠DPA. The equality of angles at P is as important as the length identity."]
@view order [layers=main,given,-diagonal,pair,-image,-circular,-base,-other] [ask="Viewed from P, why must the turn from PA to PC through PB be less than 180°? Which side of AC contains P?"] [note="All four successive turns about the interior point are positive and less than 180°. If the shorter route from PA to PC went through PD, its angle would exceed ∠DPA. Hence the route through PB has size ∠APC = 180°−α−β. Thus P lies on the side of AC opposite B and ∠APB = 180°−α−β−2θ."]
@view spiral [layers=main,given,-diagonal,pair,image,-circular,-base,-other] [ask="Put P at complex zero and use a,b,c,d for A,B,C,D. Why does d = a²/c? What does multiplication by c/a do?"] [note="The rays PC and PD are symmetric about PA, and their lengths multiply to PA². This gives d = a²/c. Multiplication by c/a sends D to A, A to C and B to a new point T with t = bc/a. It preserves directed angles, so ∠PBD = ∠PTA and ∠PTB = ∠PCA."]
@view circle [layers=main,given,-diagonal,-pair,image,circular,-base,-other] [ask="Compare the angles subtended by BC at T and A. Why does the doubled angle at P put T on (ABC)?"] [note="Compute ((t−c)/(t−b))/((a−c)/(a−b)) = (c/b)((b−a)/(c−a))². Its argument is 2θ−2θ = 0 by the chosen orientation. Thus B,C subtend equal angles at A,T and these four points are cyclic. Here T ≠ A since B ≠ D."]
@view directed [layers=main,given,diagonal,-pair,image,circular,-base,-other] [ask="Split the directed angle PTA at TB. Which sign does each term have modulo 180°?"] [note="We have ∠PTB = ∠PCA = +α and ∠BTA = ∠BCA = −γ. The signs differ because P and B lie on opposite sides of AC. Hence the directed turn from BP to BD is α−γ modulo 180°. We must still rule out a supplementary ordinary angle."]
@view lift [layers=main,given,diagonal,-pair,-image,-circular,base,-other] [ask="In ABP, ∠BAP = θ+β. Compute the ordinary ∠ABP and then locate BD inside angle ABC."] [note="Using ∠APB from the order step gives ∠ABP = θ+α. The directed turn from BA to BP is clockwise, so the turn from BA to BD is −θ−α+α−γ = −θ−γ modulo 180°. Both that turn and −θ−γ are in (−180°,0°), since BD is internal and θ+γ < 180°. They must be equal. Taking the difference from ∠ABP gives ∠PBD = |α−γ|."]
@view check [layers=main,-given,-diagonal,-pair,-image,-circular,-base,other] [ask="What if a reflex vertex is allowed? Try A = (20,0), B = (7,1), C = (−4,28), D = (−2,−14), P = (0,0)."] [note="Here the simple polygon has a reflex vertex at B and P is strictly left of every oriented edge. Dot products give ∠BPC = 90°, ∠BAC = 45°. The other two angle pairs agree by the similarity d = a²/c. But tan ∠PBD = 16/13, whereas tan α = 7/11 and tan γ = 1/3 give tan |α−γ| = 1/4. Convexity is needed for the angle order above."]
# An interior point and three angle conditions
# Source: https://www.scribd.com/document/776868664/Iran-IMO-Booklet-2000-24

# Test 3, day 1, problem 2.

# 2017 Team Selection Test, p. 16.

A = (-8, 7.5) [layers=given]
B = (-4, 0) [layers=given]
C = (4, 0) [layers=given]
O = circumcenter(A, B, C) [hidden]
bco = circumcenter(B, C, O) [hidden]
P = rotate(B, bco, -84) [layers=given]
U = homothety(A, P, dist(P, A) / dist(P, C)) [hidden]
D = rotate(U, P, -angle(C, P, A)) [layers=given]
abcd = polygon(A, B, C, D) [layers=given]
ac = segment(A, C) [color=gray, layers=given]
bd = segment(B, D) [color=purple, layers=diagonal]
ap = segment(A, P) [color=teal, layers=given]
dp = segment(D, P) [color=teal, layers=given]
bp = segment(B, P) [color=blue, layers=given]
cp = segment(C, P) [color=blue, layers=given]

pca = polygon(P, C, A) [color=blue, layers=pair]
pad = polygon(P, A, D) [color=teal, layers=pair]

T = rotate(homothety(B, P, dist(P, C)/dist(P, A)), P, angle(A, P, C)) [color=orange, layers=image]
pt = segment(P, T) [color=orange, layers=image]
tb = segment(T, B) [color=orange, layers=image]
ta = segment(T, A) [color=orange, layers=image]

v = circle(O, A) [color=purple, layers=circular]
ct = segment(C, T) [color=purple, layers=circular]

abp = polygon(A, B, P) [color=orange, layers=base]
bd1 = segment(B, D) [color=purple, width=2, layers=base]

P_2 = (0, 0) [label="P", layers=other]
A_2 = (5, 0) [label="A", layers=other]
B_2 = (7/4, 1/4) [label="B", layers=other]
C_2 = (-1, 7) [label="C", layers=other]
D_2 = (-1/2, -7/2) [label="D", layers=other]
abc2 = polygon(A_2, B_2, C_2, D_2) [layers=other]
ap2 = segment(A_2, P_2) [color=teal, layers=other]
dp2 = segment(D_2, P_2) [color=teal, layers=other]
bp2 = segment(B_2, P_2) [color=blue, layers=other]
cp2 = segment(C_2, P_2) [color=blue, layers=other]
ac2 = segment(A_2, C_2) [color=gray, layers=other]
bd2 = segment(B_2, D_2) [color=purple, layers=other]
