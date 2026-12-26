@version 2
@writeup "## ISL 2012 G6\n\nLet $ABC$ be a triangle with circumcenter $O$ and incenter $I$. The points $D$, $E$ and $F$ on the sides $BC$, $CA$ and $AB$ respectively are such that $BD+BF=CA$ and $CD+CE=AB$. The circumcircles of the triangles $BFD$ and $CDE$ intersect at $P\\ne D$.\n\nProve that $OP=OI$.\n"
@title "ISL 2012 G6 · Adding two chords to pin down a circle"
@layer bisect [visible=false]
@layer project [visible=false]
@layer outside [visible=false]
@layer middle [visible=false]
@layer other [visible=false]
@layer links [visible=false]
@layer target [visible=false]
@layer finish [visible=false]
@view step_1 [layers=main,-bisect,-project,-outside,-middle,-other,-links,-target,-finish] [ask="The sum BF + BD is fixed. Let BI meet (BFD) again at U. Could this sum determine BU?"] [note="It does. Put β = ∠ABC/2. Both chords BF and BD make angle β with the bisector. Look at their midpoints. The perpendiculars from the circle’s center to these chords will turn the length sum into a projection on BI."]
@view step_2 [layers=main,bisect,project,-outside,-middle,-other,-links,-target,-finish] [ask="Let K be the blue center. How do the projections of BK onto BA and BC add up to BU cos β?"] [note="The projections on BA and BC are BF/2 and BD/2 since a circle center projects to chord midpoints. Resolve BK along BI and perpendicular to it. The perpendicular components cancel in the sum by symmetry of the rays. The component along BI is positive since the sum is positive. It equals BU/2 by the midpoint of chord BU, so the sum is 2(BU/2) cos β. Hence 2BU cos β = BF + BD = CA."]
@view step_3 [layers=main,bisect,-project,outside,-middle,-other,-links,-target,-finish] [ask="For M where BI meets (ABC) again, the same argument gives 2BM cos β = BA + BC. What is 2BI cos β?"] [note="BI cos β is the distance from B to the incircle contact on BC. Equal tangent lengths give twice this distance as BA + BC − CA. Adding the formula for BU gives 2(BI + BU) cos β = BA + BC = 2BM cos β. Thus BI + BU = BM."]
@view step_4 [layers=main,bisect,-project,outside,middle,-other,-links,-target,-finish] [ask="BI + BU = BM. Why must OI = OU? What happens on the bisector from C?"] [note="I and U are symmetric about the midpoint N of chord BM. Since O lies on its perpendicular bisector, OI = OU. Likewise the second crossing V of CI with (CDE) satisfies OV = OI by CD + CE = AB. Thus I,U,V belong to the circle centered at O through I."]
@view step_5 [layers=main,bisect,-project,-outside,-middle,other,-links,target,-finish] [ask="To add P to the circle through I,U,V, split ∠UPV at PD. Which angles on BC replace the two parts?"] [note="Use directed angles modulo 180°. Since B,F,U,P,D share a circle, ∠UPD = ∠UBD. Likewise ∠DPV = ∠DCV. Their sum is the turn from BI to CI since BD and DC are collinear. This equals ∠UIV whenever U,V differ from I."]
@view step_6 [layers=main,bisect,-project,-outside,-middle,other,links,target,-finish] [ask="∠UPV = ∠UIV. Why is this enough to get OP = OI? What if P is already U, V or I?"] [note="For distinct I,U,V,P the angle equality puts P on (IUV). That circle has center O, so OP = OI. If P equals one of the three known points the equality is immediate. One possible issue remains when the circle through I,U,V cannot be named using three distinct points."]
@view step_7 [layers=main,bisect,-project,-outside,-middle,other,-links,target,finish] [ask="If U = I, what replaces the chord IU in the angle argument? What if both U and V equal I?"] [note="If U = I, then I is the midpoint of BM and BI ⟂ OI unless O = I. Thus BI is the tangent at I to the target circle. The turn from BI to CI equals ∠IPV by the same two-circle computation, so the tangent–chord criterion puts P on that circle through I and V. The other case is symmetric. If both U,V equal I, the two original circles already meet at D and I, so P = I."]
# Two side-length sums

A = (-3.5, 5)
B = (-4, 0)
C = (4, 0)
abc = polygon(A, B, C)
O = circumcenter(A, B, C)
I = incenter(A, B, C)
base = segment(B, C)
D = on(base, 4/5)
F = intersect(segment(B, A), circle(B, dist(C, A)-dist(B, D)), near(B))
E = intersect(segment(C, A), circle(C, dist(A, B)-dist(C, D)), near(C))
u = circumcircle(B, F, D) [color=blue]
v = circumcircle(C, D, E) [color=teal]
P = intersect(u, v, other(D))
s_1 = segment(O, P) [color=purple, layers=finish]
s_2 = segment(O, I) [color=purple, layers=finish]

U = intersect(line(B, I), u, other(B)) [color=blue, layers=bisect]
bi = line(B, I) [color=blue, dash=dashed, layers=bisect]

K = center(u) [color=orange, layers=project]
bk = segment(B, K) [color=orange, layers=project]
ku = segment(K, midpoint(B, U)) [color=orange, layers=project]
kf = segment(K, midpoint(B, F)) [color=orange, layers=project]
kd = segment(K, midpoint(B, D)) [color=orange, layers=project]

gamma = circumcircle(A, B, C) [color=gray, layers=outside]
M = intersect(line(B, I), gamma, other(B)) [color=purple, layers=outside]
inner = incircle(A, B, C) [color=orange, layers=outside]
radius = segment(I, foot(I, B, C)) [color=orange, layers=outside]

N = midpoint(B, M) [color=purple, layers=middle]
onAxis = segment(O, N) [color=purple, layers=middle]
ou = segment(O, U) [color=blue, layers=middle]
oi = segment(O, I) [color=orange, layers=middle]

V = intersect(line(C, I), v, other(C)) [color=teal, layers=other]
ci = line(C, I) [color=teal, dash=dashed, layers=other]
pd = segment(P, D) [color=purple, layers=other]
up = segment(U, P) [color=blue, layers=other]
vp = segment(V, P) [color=teal, layers=other]

r_OU = segment(O, U) [color=orange, layers=links]
r_OV = segment(O, V) [color=orange, layers=links]

fixedRing = circle(O, I) [color=orange, layers=target]
