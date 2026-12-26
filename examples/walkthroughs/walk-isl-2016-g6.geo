@version 2
@writeup "## ISL 2016 G6\n\nLet $ABCD$ be a convex quadrilateral with $\\angle ABC=\\angle ADC<90^\\circ$. The internal angle bisectors of $\\angle ABC$ and $\\angle ADC$ meet $AC$ at $E$ and $F$ respectively, and meet each other at point $P$. Let $M$ be the midpoint of $AC$ and let $\\omega$ be the circumcircle of triangle $BPD$. Segments $BM$ and $DM$ intersect $\\omega$ again at $X$ and $Y$ respectively. Denote by $Q$ the intersection point of lines $XE$ and $YF$.\n\nProve that $PQ\\perp AC$.\n"
@title "ISL 2016 G6 · Turning two bisectors into one diameter"
@layer original [visible=true]
@layer trial [visible=false]
@layer ring [visible=false]
@layer bisect [visible=false]
@layer arc [visible=false]
@layer parallel [visible=false]
@layer both [visible=false]
@layer finish [visible=false]
@view step_1 [layers=main,original,-trial,-ring,-bisect,-arc,-parallel,-both,-finish] [ask="Power at M gives MB·MX = MD·MY. Can we guess this product from MA = MC and the equal angles at B and D?"] [note="Try MA², which would make both products fit a pair of similar triangles. Construct T on MD with MD·MT = MA². Since ∠ADC < 90°, D is outside the circle with diameter AC, so MD > MA and T lies strictly between M and D. We will identify T as Y."]
@view step_2 [layers=main,-original,trial,-ring,-bisect,-arc,-parallel,-both,-finish] [ask="For MD·MT = MA² = MC², which similarities explain why A,B,C,T are cyclic?"] [note="By proportional sides about M, triangles MAT and MDA are mirror similar, as are MCT and MDC. With directed angles modulo 180° we get ∠ATC = ∠ATM + ∠MTC = ∠MAD + ∠DCM = ∠CDA. The equal opposite angles in the convex quadrilateral give ∠CDA = ∠ABC in directed notation, hence T is on (ABC)."]
@view step_3 [layers=main,-original,trial,ring,-bisect,-arc,-parallel,-both,-finish] [ask="T lies on (ABC). Can you show ∠BTD = ∠BPD by inserting C at T and the two half angles at P?"] [note="From cyclicity and the second similarity, ∠BTD = ∠BTC + ∠CTM = ∠BAC + ∠MCD, the turn from AB to CD. Meanwhile the turn from PB to PD is the sum of ∠PBA, the turn from AB to CD, and ∠CDP. The two signed half angles cancel. Thus T lies on ω and equals Y. Similarly X lies on (ADC) and MB·MX = MA²."]
@view step_4 [layers=main,-original,-trial,ring,bisect,-arc,-parallel,-both,-finish] [ask="Now Y = T. Why does FA/FC = DA/DC also equal YA/YC, and what does this make YF?"] [note="The two similarities give YA/YM = DA/MA and YC/YM = DC/MC. Divide and use MA = MC. By the angle bisector theorem at D, FA/FC = DA/DC = YA/YC, so by its converse YF is the internal bisector of AYC. Similarly XE is the internal bisector of AXC."]
@view step_5 [layers=main,-original,-trial,ring,bisect,arc,-parallel,-both,-finish] [ask="Let U be the second intersection of BE and (ABC). Why is YU perpendicular to YF?"] [note="Since BE bisects ABC, U is the midpoint of the arc AC away from B. The point Y is on this same arc, so YU is the external bisector at Y. Therefore YU ⟂ YF. If Y = U, then D is on the perpendicular bisector of AC, so F = M and P,Q already lie on this perpendicular. The same direct argument applies if E = M."]
@view step_6 [layers=main,-original,-trial,ring,-bisect,arc,parallel,-both,-finish] [ask="Draw PS parallel to AC with S on ω. Compare ∠PSY and ∠UCY. Why does S lie on YU?"] [note="We have ∠PSY = ∠PBY = ∠UBY = ∠UCY using ω and (ABC). But ∠UCY = ∠UCA + ∠ACY = ∠CAU + ∠ACY = ∠CYU + ∠ACY, the turn from AC to YU. Since PS ∥ AC this makes SY and YU the same line. This angle calculation is for distinct points. When two auxiliary points coincide, use nearby configurations and pass to the limit in the final incidence."]
@view step_7 [layers=main,original,-trial,-ring,-bisect,-arc,parallel,both,-finish] [ask="We have SY ⟂ YF. What does the same argument at X tell us about the point opposite S on ω?"] [note="Interchanging B and D, and X and Y, gives SX ⟂ XE. The opposite endpoint of the diameter from S therefore lies on both YF and XE by the right-angle theorem. Their intersection is Q, so SQ is a diameter of ω. This conclusion by continuity also covers coincidences whenever the original lines determine Q."]
@view step_8 [layers=main,original,-trial,-ring,-bisect,-arc,parallel,both,finish] [ask="SQ is a diameter. Which angle at P gives the result, and why did we choose the parallel through P?"] [note="Since P lies on ω, the angle SPQ is right. With PS ∥ AC, this gives PQ ⟂ AC. If the parallel is tangent at P, the diameter from P is directly perpendicular to it. The parallel gave the same S for the two separate bisector arguments."]
# Two equal opposite angles and their bisectors

A = (-4, 0)
C = (4, 0)
B = (-3, 4)
w = reflect(circumcircle(A, B, C), line(A, C)) [hidden]
D = rotate(reflect(B, line(A, C)), center(w), -35) [label_angle=145, label_dist=8]
q = polygon(A, B, C, D)
b = bisector(A, B, C) [color=teal]
d = bisector(A, D, C) [color=blue]
E = intersect(b, line(A, C))
F = intersect(d, line(A, C))
P = intersect(b, d) [label_angle=160, label_dist=11]
M = midpoint(A, C)
s_1 = segment(A, C) [color=gray]
s_2 = segment(B, M) [color=gray]
s_3 = segment(D, M) [color=gray]
ω = circumcircle(B, P, D) [color=gray, label="ω"]
X = intersect(line(B, M), ω, other(B)) [label_angle=60, label_dist=11]
Y = intersect(line(D, M), ω, other(D)) [label_angle=280, label_dist=10, layers=original,bisect,arc,parallel]
x = line(X, E) [color=teal, layers=original]
y = line(Y, F) [color=blue, layers=original]
Q = intersect(x, y) [label_angle=25, label_dist=8, layers=original]
s_4 = segment(P, Q) [color=purple, layers=finish]

T = homothety(D, M, dist(M, A)*dist(M, A)/(dist(M, D)*dist(M, D))) [color=orange, label_angle=280, label_dist=10, layers=trial]
at = segment(A, T) [color=orange, layers=trial]
ct = segment(C, T) [color=orange, layers=trial]
bt = segment(B, T) [color=gray, dash=dashed, layers=trial]

gamma = circumcircle(A, B, C) [color=orange, layers=ring]

c_YA = segment(Y, A) [color=orange, layers=bisect]
c_YC = segment(Y, C) [color=orange, layers=bisect]
c_YF = segment(Y, F) [color=blue, layers=bisect]

U = intersect(b, gamma, other(B)) [color=orange, layers=arc]
yu = line(Y, U) [color=orange, layers=arc]
bu = segment(B, U) [color=teal, layers=arc]

S = intersect(parallel(P, line(A, C)), ω, other(P)) [color=purple, layers=parallel]
ps = segment(P, S) [color=purple, layers=parallel]
sy = segment(S, Y) [color=purple, layers=parallel]

c_SX = segment(S, X) [color=purple, layers=both]
c_SQ = segment(S, Q) [color=purple, layers=both]
r_SXQ = mark_right(S, X, Q) [color=purple, layers=both]
r_SYQ = mark_right(S, Y, Q) [color=purple, layers=both]

r_SPQ = mark_right(S, P, Q) [color=orange, layers=finish]
