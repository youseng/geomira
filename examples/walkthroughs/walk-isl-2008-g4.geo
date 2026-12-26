@version 2
@writeup "## ISL 2008 G4\n\nIn an acute triangle $ABC$ segments $BE$ and $CF$ are altitudes. Two circles passing through the points $A$ and $F$ are tangent to the line $BC$ at the points $P$ and $Q$ so that $B$ lies between $C$ and $Q$.\n\nProve that the lines $PE$ and $QF$ intersect on the circumcircle of triangle $AEF$.\n"
@title "ISL 2008 G4 · A quarter-turn between two altitudes"
@layer original [visible=true]
@layer altitude [visible=false]
@layer power [visible=false]
@layer similar [visible=false]
@layer turn [visible=false]
@layer quarter [visible=false]
@layer finish [visible=false]
@view step_1 [layers=main,original,-altitude,-power,-similar,-turn,-quarter,-finish] [ask="What do the two tangencies at P,Q say about BP and BQ? Which product on AB equals both squares?"] [note="Power at B gives BP² = BA·BF = BQ², so P and Q are symmetric about B. Introduce the third altitude AD and orthocenter H. We can transfer BA·BF to other secants using the right angles already in the figure."]
@view step_2 [layers=main,-original,altitude,power,-similar,-turn,-quarter,-finish] [ask="Let D be the foot from A and H the orthocenter. Why does BA·BF = BC·BD = BE·BH?"] [note="The circle with diameter AC contains D,F, since ∠ADC and ∠AFC are right. Power at B gives BA·BF = BC·BD. Also C,D,H,E are cyclic with diameter CH because ∠CDH and ∠CEH are right. The second power identity follows. In particular BD < BP < BC, so D lies between B and P."]
@view step_3 [layers=main,-original,altitude,-power,similar,-turn,-quarter,-finish] [ask="We have BP² = BE·BH. How do similar triangles turn the direction of PE into an angle involving PH?"] [note="Since B,H,E are collinear and BP/BE = BH/BP, triangles BPH and BEP are mirror similar by the included angle at B. Thus ∠EPB = ∠BHP as directed angles modulo 180°. Since BH is perpendicular to AE, the next target is a convenient perpendicular to HP."]
@view step_4 [layers=main,-original,altitude,-power,-similar,turn,-quarter,-finish] [ask="Use BQ = BP to compute DP·DQ. Why does this equal DA·DH?"] [note="The order Q,B,D,P gives DP·DQ = (BP − BD)(BP + BD) = BP² − BD² = BD·DC. The right triangles BDH and ADC are similar since BH ⟂ AC and AD ⟂ BC. Thus BD·DC = DA·DH. This relation balances the two perpendicular lines through D."]
@view step_5 [layers=main,-original,altitude,-power,-similar,turn,quarter,-finish] [ask="DA/DP = DQ/DH. Rotate about D through a right angle and scale to take P to A. Where does H go?"] [note="The same motion sends H to Q. The rays DP,DH are perpendicular, as are DA,DQ, and the length ratios agree. Thus PH ⟂ AQ. As BH ⟂ AE, the directed angle ∠BHP equals the turn from AE to AQ. Combining with the earlier similarity gives ∠EPB = ∠EAQ."]
@view step_6 [layers=main,original,altitude,-power,-similar,-turn,quarter,-finish] [ask="We have ∠EPB = ∠EAQ. Which tangent–chord equality supplies the turn from AQ to AF?"] [note="In the circle through A,F,Q the line BQ is tangent at Q, so ∠BQF = ∠QAF. Add this to ∠EPB = ∠EAQ. The two base directions PB and QB are the same modulo 180°, so the turn from PE to QF equals ∠EAF."]
@view step_7 [layers=main,original,-altitude,-power,-similar,-turn,-quarter,finish] [ask="The turn from PE to QF equals ∠EAF. Why do the lines meet, and where is their intersection S?"] [note="The angle EAF is nonzero modulo 180°, hence the lines are not parallel. Their intersection S satisfies ∠ESF = ∠EAF in directed angles, which puts S on (AEF). If S coincides with E or F the incidence already holds. The key was the quarter-turn, converting equal products into a useful perpendicular."]
# Two circles tangent to the base through an altitude foot

A = (-0.5, 8)
B = (-4, 0)
C = (4, 0)
abc = polygon(A, B, C)
E = foot(B, C, A) [label_angle=285, label_dist=10]
F = foot(C, A, B) [label_angle=152, label_dist=8]
s_1 = segment(B, E) [color=gray]
s_2 = segment(C, F) [color=gray]
w = circle(B, sqrt(dist(B, A)*dist(B, F))) [hidden]
P = intersect(w, line(B, C), near(C))
Q = intersect(w, line(B, C), other(P))
s_3 = segment(Q, B) [color=gray]
u = circumcircle(A, F, P) [color=blue, layers=original]
v = circumcircle(A, F, Q) [color=teal, layers=original]
l = line(P, E) [color=blue, layers=original]
m = line(Q, F) [color=teal, layers=original]

D = foot(A, B, C) [color=orange, layers=altitude]
H = orthocenter(A, B, C) [color=purple, label_angle=5, label_dist=10, layers=altitude]
ad = segment(A, D) [color=orange, layers=altitude]

g1 = diameter_circle(A, C) [color=blue, layers=power]
g2 = diameter_circle(C, H) [color=teal, layers=power]

c_PE = segment(P, E) [color=orange, layers=similar]
c_PH = segment(P, H) [color=orange, layers=similar]
c_BE = segment(B, E) [color=orange, layers=similar]
c_BP = segment(B, P) [color=orange, layers=similar]

c_DP = segment(D, P) [color=purple, layers=turn]
c_DQ = segment(D, Q) [color=purple, layers=turn]
c_DH = segment(D, H) [color=purple, layers=turn]

p_AQ = segment(A, Q) [color=teal, layers=quarter]
p_PH = segment(P, H) [color=teal, layers=quarter]

S = intersect(l, m) [color=purple, label_angle=40, label_dist=8, layers=finish]
g2end = circumcircle(A, E, F) [color=purple, layers=finish]
