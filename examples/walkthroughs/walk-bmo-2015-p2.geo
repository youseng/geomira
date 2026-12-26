@version 2
@writeup "## BMO 2015 P2\n\nLet $ABC$ be a scalene triangle with incentre $I$ and circumcircle ($\\omega$). The lines $AI, BI, CI$ intersect $(\\omega)$ for the second time at the points $D, E, F$, respectively. The lines through $I$ parallel to the sides $BC, AC, AB$ intersect the lines $EF, DF, DE$ at the points $K, L, M$, respectively. Prove that the points $K, L, M$ are collinear.\n"
@title "BMO 2015 P2 · Three signed ratios from the orthocenter"
@layer cross [visible=true]
@layer altitudes [visible=false]
@layer origin [visible=false]
@layer first [visible=false]
@layer sides [visible=false]
@layer answer [visible=false]
@view start [layers=main,cross,-altitudes,-origin,-first,-sides,-answer] [ask="D,E,F bisect the arcs opposite A,B,C. What is the angle between AD and EF?"] [note="Let U = AD ∩ EF. Around the circle the order is A,F,B,D,C,E up to reversal. The arc AE measures ∠B, and the arc FD through B measures ∠C+∠A. The intersecting chords formula gives ∠AUE = 90°. Therefore ID is an altitude of DEF."]
@view center [layers=main,-cross,altitudes,-origin,-first,-sides,-answer] [ask="By cycling the vertices, I is the orthocenter of DEF. With the circumcenter O as origin, how can we write I?"] [note="Use position vectors. The point D+E+F has difference E+F from D. This is perpendicular to E−F because E and F have equal length. The same test at the other vertices proves I = D+E+F."]
@view parallel [layers=main,-cross,-altitudes,origin,first,-sides,-answer] [ask="The radius OD is perpendicular to BC. Since IK ∥ BC, how can we compare K·D and I·D?"] [note="As D bisects arc BC, it lies on the perpendicular bisector of BC. Thus (K−I)·D = 0. Using I = D+E+F gives (K−E)·D = (D+F)·D and (F−K)·D = −(D+E)·D."]
@view ratio [layers=main,-cross,-altitudes,origin,first,sides,-answer] [ask="K lies on EF. How do these two dot products give the directed ratio EK/KF?"] [note="The two displacement vectors are collinear, so their signed ratio equals the ratio of their projections onto OD. Write w(U,V) = R²+U·V = |U+V|²/2, with R the circumradius. We get EK/KF = −w(D,F)/w(D,E). The weights are positive because no two of D,E,F are antipodes. Indeed each intervening arc is the sum of two triangle angles, less than 180°."]
@view cycle [layers=main,cross,-altitudes,origin,-first,-sides,-answer] [ask="Now write FL/LD and DM/ME. Which symmetric weights disappear in the product?"] [note="Cycling yields FL/LD = −w(E,D)/w(E,F) and DM/ME = −w(F,E)/w(F,D). The function w is symmetric, so all weights cancel and the product of the three directed ratios is −1."]
@view finish [layers=main,cross,-altitudes,-origin,-first,-sides,answer] [ask="What does the converse of Menelaus give? Why is the negative sign essential?"] [note="The converse gives collinearity of K,L,M on the three sidelines of DEF. Each ratio is negative because the intersection is external. Using only magnitudes would lose the information distinguishing an odd number of external divisions from an even number."]
# Three parallels through the incentre

A = (-0.7, 4.1)
B = (-4, 0)
C = (4, 0)
abc = polygon(A, B, C)
I = incenter(A, B, C) [label_angle=215, label_dist=12]
ω = circumcircle(A, B, C) [color=blue, label="ω"]
D = intersect(ω, line(A, I), other(A))
E = intersect(ω, line(B, I), other(B)) [label_angle=110, label_dist=10]
F = intersect(ω, line(C, I), other(C)) [label_angle=160, label_dist=13]
a = segment(A, D) [color=gray]
b = segment(B, E) [color=gray]
c = segment(C, F) [color=gray]
K = intersect(line(E, F), parallel(I, line(B, C)))
L = intersect(line(D, F), parallel(I, line(A, C))) [layers=cross]
M = intersect(line(D, E), parallel(I, line(A, B))) [layers=cross]
e = segment(E, K) [color=teal]
f = segment(D, L) [color=teal, layers=cross]
g = segment(D, M) [color=teal, layers=cross]
p = segment(I, K) [color=purple]
q = segment(I, L) [color=purple, layers=cross]
r = segment(I, M) [color=purple, layers=cross]

tri = polygon(D, E, F) [color=orange, layers=altitudes]
U = intersect(line(A, D), line(E, F)) [color=orange, label_angle=340, label_dist=13, layers=altitudes]
right = mark_right(A, U, E) [color=orange, layers=altitudes]

O = circumcenter(A, B, C) [color=orange, label_angle=290, label_dist=11, layers=origin]
od = segment(O, D) [color=orange, layers=origin]
base = line(B, C) [color=orange, dash=dashed, layers=origin]

ef1 = line(E, F) [color=teal, layers=first]
ik1 = parallel(I, line(B, C)) [color=purple, layers=first]

de = segment(D, E) [color=blue, layers=sides]
df = segment(D, F) [color=blue, layers=sides]

answer1 = line(K, L) [color=orange, width=2, layers=answer]
