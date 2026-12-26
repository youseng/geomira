@version 2
@writeup "## ISL 2016 G1\n\nIn a convex pentagon $ABCDE$, let $F$ be a point on $AC$ such that $\\angle FBC=90^\\circ$. Suppose triangles $ABF$, $ACD$ and $ADE$ are similar isosceles triangles with $\\angle FAB=\\angle FBA=\\angle DAC$ $=\\angle DCA=\\angle EAD=\\angle EDA$. Let $M$ be the midpoint of $CF$. Point $X$ is chosen such that $AMXE$ is a parallelogram.\n\nShow that $BD,EM$ and $FX$ are concurrent.\n"
@title "ISL 2016 G1 · A mirror hidden in a parallelogram"
@layer similar [visible=false]
@layer ring [visible=false]
@layer collinear [visible=false]
@layer median [visible=false]
@layer mirror [visible=false]
@layer finish [visible=false]
@view step_1 [layers=main,-similar,-ring,-collinear,-median,-mirror,-finish] [ask="Call each equal base angle θ. Which two ratios follow from the similarity of ABF and ACD?"] [note="Matching base and leg gives AB/AC = AF/AD, or AB/AF = AC/AD. The second form compares sides of two larger triangles. Also ∠BFC = 2θ by the exterior angle theorem. Since BCF is right at B we know 0° < θ < 45°."]
@view step_2 [layers=main,similar,-ring,-collinear,-median,-mirror,-finish] [ask="AB/AF = AC/AD and ∠BAC = ∠FAD. How large is ∠AFD?"] [note="Triangles ABC and AFD are directly similar by two proportional sides and the included angle. Hence ∠AFD = ∠ABC = 90° + θ. Since ∠AED = 180° − 2θ, this suggests that E is the center of a circle through A, F and D."]
@view step_3 [layers=main,similar,ring,-collinear,-median,-mirror,-finish] [ask="Why does ∠AFD = 90° + θ put F on the circle with center E through A and D?"] [note="The circumcenter of AFD is across AD from F because ∠AFD is obtuse. Its smaller central angle over AD is 360° − 2(90° + θ) = 180° − 2θ. So its triangle with base AD has both base angles θ. This determines E on that side of AD. We have EF = EA = ED."]
@view step_4 [layers=main,-similar,ring,collinear,-median,-mirror,-finish] [ask="Now EF = EA. Compare ∠EFA with ∠BFC. Where are F and D relative to the rays EB and EX?"] [note="The base angle ∠EFA = ∠EAF = 2θ equals ∠BFC, the exterior angle of ABF at F. As B,E are on opposite sides of AC, B,F,E are collinear with F between B and E. Also ∠EDA = ∠DAC gives ED ∥ AC. With EX ∥ AM the points E,D,X lie on the same ray from E."]
@view step_5 [layers=main,-similar,-ring,collinear,median,-mirror,-finish] [ask="Since M is the midpoint of the hypotenuse CF, MB = MF. Can you match EFA with MFB?"] [note="Both are isosceles, with base angles 2θ and equal bases FA = FB. They are congruent. Thus AE = MB and EF = MF. The parallelogram now gives MX = AE = MB and EX = AM = AF + FM = BF + FE = BE. In particular ED = EF < EX, so D is between E and X."]
@view step_6 [layers=main,-similar,-ring,collinear,median,mirror,-finish] [ask="E and M are both equidistant from B and X. What happens to F and D under reflection in EM?"] [note="Line EM is the perpendicular bisector of BX. It swaps B and X, thus the two rays from E, and takes F to D because EF = ED. Consequently it exchanges lines BD and XF. For concurrence we still need to know these two lines actually cross."]
@view step_7 [layers=main,-similar,-ring,collinear,-median,mirror,finish] [ask="Reflection in EM swaps BD and XF. Why must the intersection exist, and why does it lie on EM?"] [note="Along the two rays the orders are E,F,B and E,D,X. Thus BD and FX are the diagonals of the convex quadrilateral FBXD. They intersect in a unique point. The reflection fixes that point because it exchanges the diagonals, and the fixed points of the reflection lie on EM."]
# Three similar isosceles triangles

B = (0, 0) [label_angle=215, label_dist=11]
C = (5, 0)
rise = perp(B, line(B, C)) [color=gray, dash=dashed]
F = on(rise, 4/5) [label_angle=300, label_dist=11]
A = intersect(line(C, F), circle(F, B), far_from(C))
D = intersect(reflect(line(A, B), line(A, C)), perp_bisector(A, C))
E = intersect(reflect(line(A, C), line(A, D)), perp_bisector(A, D))
q = polygon(A, B, C, D, E)
s_1 = segment(A, C) [color=gray]
s_2 = segment(A, D) [color=gray]
s_3 = segment(B, F) [color=gray]
M = midpoint(C, F)
X = translate(M, A, E)
s_4 = segment(M, X) [color=gray]
s_5 = segment(E, X) [color=gray]
b = line(B, D) [color=blue, layers=finish]
e = line(E, M) [color=teal, layers=mirror]
f = line(F, X) [color=purple, layers=finish]

c_FD = segment(F, D) [color=orange, layers=similar]
m_AFD = mark_angle(A, F, D) [color=purple, layers=similar]
m_ABC = mark_angle(A, B, C) [color=purple, layers=similar]

w = circle(E, A) [color=blue, layers=ring]
c_EF = segment(E, F) [color=blue, layers=ring]
c_ED = segment(E, D) [color=blue, layers=ring]

c_EB = segment(E, B) [color=teal, layers=collinear]
c_EX = segment(E, X) [color=teal, layers=collinear]

circ = circle(M, F) [color=orange, layers=median]
mb = segment(M, B) [color=orange, layers=median]
mf = segment(M, F) [color=orange, layers=median]

c_BX = segment(B, X) [color=orange, layers=mirror]

T = intersect(b, f) [color=orange, layers=finish]
