@version 2
@writeup "## China TST 2026 P13\n\nIn an acute triangle $ABC$ with $AB \\neq AC$, let $D$ be a point on the circumcircle such that $AD \\perp BC$.\n\nPoints $P, Q$ lie inside $\\triangle ABC$ satisfying\n$$\\angle APB = \\angle APC = 180^\\circ - \\angle ACB,$$\n$$\\angle AQB = \\angle AQC = 180^\\circ - \\angle ABC.$$\nProve that $A, P, Q, D$ are concyclic.\n"
@title "China TST 2026 P13 · Sending the desired circle to a line"
@layer conclusion [visible=false]
@layer green [visible=true]
@layer blue [visible=true]
@layer axis [visible=false]
@layer circle [visible=false]
@layer cross [visible=false]
@layer ratio [visible=false]
@layer linegoal [visible=false]
@view step_1 [layers=main,-conclusion,green,blue,-axis,-circle,-cross,-ratio,-linegoal] [ask="A lies on the desired circle. Which transformation at A exchanges B and C while changing our target into collinearity?"] [note="Invert with power AB·AC and then reflect in the bisector of A. Put A = 0 in complex coordinates and write b,c for B,C. The combined map is x′ = bc/x. It swaps B,C and sends the circumcircle to BC. Since altitude AD and AO are isogonal for circumcentre O, D′ = AO ∩ BC. Indeed ∠BAO = 90°−C = ∠DAC."]
@view step_2 [layers=main,-conclusion,-green,blue,axis,-circle,-cross,-ratio,-linegoal] [ask="For any X,Y the map gives (XA,XY) = (Y′A,Y′X′) modulo 180°. Which line through B must contain P′?"] [note="The ratios (y−x)/(−x) and (x′−y′)/(−y′) are identical. Orient ABC counterclockwise. Using X=P,Y=C gives (BA,BP′) = (PA,PC) = C modulo 180°. Thus BP′ is tangent to the original circumcircle at B. With Y=B we get (CA,CP′) = −C and hence (CB,CP′) = −2C."]
@view step_3 [layers=main,-conclusion,-green,blue,axis,circle,-cross,-ratio,-linegoal] [ask="Let T be the intersection of the tangents at B,C and L the second cut of AO with the circle on OT. Why does CP′ pass through L?"] [note="The right angles at B,C put them on the circle with diameter OT. Thus (CB,CL) = (OB,OL) = (OB,OA) = −2C by the central angle theorem in ABC. Therefore P′ = BT ∩ CL. The second point L exists since the tangent at O to the new circle is parallel to BC, unlike AO. Also L ≠ T by AB ≠ AC."]
@view step_4 [layers=main,-conclusion,-green,-blue,axis,circle,cross,-ratio,-linegoal] [ask="Interchanging B,C gives Q′ = CT ∩ BL. Put K = TL ∩ BC. How are K and D′ positioned on BC?"] [note="OB = OC makes LO one of the two angle bisectors of the pair LB,LC. Since TL ⟂ LO, it is the other. Therefore K and D′ divide BC externally and internally in the same unsigned ratio LB/LC. They exist as finite points since AO meets BC and is not perpendicular to it."]
@view step_5 [layers=main,-conclusion,-green,-blue,axis,circle,cross,ratio,-linegoal] [ask="Use barycentrics in BCT. If L has weights (u,v,w), what weights represent P′, Q′, K and D′?"] [note="Intersecting CL with BT drops the C weight, giving P′ = (u,0,w). Likewise Q′ = (0,v,w) and K = (u,v,0). On BC, internal and external division in the same ratio amounts to changing the sign of one weight. Hence D′ = (u,−v,0), exactly the difference of the representative triples for P′ and Q′."]
@view step_6 [layers=main,-conclusion,-green,-blue,axis,circle,cross,ratio,linegoal] [ask="So P′,Q′,D′ are collinear. Could their line contain A, in which case it would map back to a line?"] [note="That would put P on AD. The opposite ray to PA bisects ∠BPC because P is interior and the two angles at P are equal. A bisector perpendicular to BC would force PB = PC, and AD would be the perpendicular bisector of BC. This contradicts AB ≠ AC."]
@view step_7 [layers=main,conclusion,green,blue,-axis,-circle,-cross,-ratio,-linegoal] [ask="What does the inverse map now give? Why did we combine the inversion with a reflection?"] [note="The line avoiding A maps back to a circle through A,P,Q,D. The reflection made the map exchange B and C and changed the altitude into AO. Those two features let us use a tangent and a pair of angle bisectors on the same auxiliary circle."]
# Two pairs of equal angles inside an acute triangle
# Source: https://artofproblemsolving.com/community/c6h3802588p37600993
# Test 2, Day 1, Problem 13.

A = (2.32, 5.1) [label_angle=120]
B = (-4, -2)
C = (4, -2)
abc = polygon(A, B, C)
ω = circle(A, B, C) [color=gray]
D = intersect(ω, perp(A, line(B, C)), other(A)) [label_angle=340, label_dist=6]
ad = segment(A, D)
m = mark_right(A, foot(A, B, C), C)
u = circle(A, B, reflect(C, line(A, B))) [hidden]
v = circle(A, C, spiral(C, A, B, A, C)) [hidden]
P = intersect(u, v, other(A)) [color=blue, label_angle=160, label_dist=6, layers=blue]
w = circle(A, C, reflect(B, line(A, C))) [hidden]
z = circle(A, B, spiral(B, A, C, A, B)) [hidden]
Q = intersect(w, z, other(A)) [color=teal, label_angle=160, label_dist=6, layers=green]
ap = segment(A, P) [color=blue, layers=blue]
bp = segment(B, P) [color=blue, layers=blue]
cp = segment(C, P) [color=blue, layers=blue]
aq = segment(A, Q) [color=teal, layers=green]
bq = segment(B, Q) [color=teal, layers=green]
cq = segment(C, Q) [color=teal, layers=green]
m_1 = mark_angle(A, P, B) [color=blue, layers=blue]
m_2 = mark_angle(A, P, C) [color=blue, layers=blue]
m_3 = mark_angle(A, Q, B, 2) [color=teal, layers=green]
m_4 = mark_angle(A, Q, C, 2) [color=teal, layers=green]
γ = circle(A, P, Q) [color=purple, dash=dashed, layers=conclusion]

O = center(ω) [color=orange, label_angle=25, label_dist=7, layers=axis]
axisLine = line(A, O) [color=orange, dash=dashed, layers=axis]

T = intersect(tangent(B, ω), tangent(C, ω)) [color=orange, label_angle=255, label_dist=8, layers=circle]
aux = diameter_circle(O, T) [color=orange, layers=circle]
L = intersect(aux, line(A, O), other(O)) [color=orange, label_angle=215, label_dist=11, layers=circle]
tB = line(B, T) [color=teal, layers=circle]
tC = line(C, T) [color=teal, layers=circle]

D_1 = intersect(line(A, O), line(B, C)) [label="D′", color=orange, label_angle=110, label_dist=9, layers=cross]
P_1 = intersect(line(B, T), line(C, L)) [label="P′", color=blue, label_angle=5, label_dist=6, layers=cross]
Q_1 = intersect(line(C, T), line(B, L)) [label="Q′", color=teal, layers=cross]
K = intersect(line(T, L), line(B, C)) [color=purple, layers=cross]
crossB = line(B, L) [color=blue, layers=cross]
crossC = line(C, L) [color=teal, layers=cross]
crossT = line(T, L) [color=gray, layers=cross]

tri_BK = segment(B, K) [color=orange, layers=ratio]
tri_BT = segment(B, T) [color=orange, layers=ratio]
tri_CT = segment(C, T) [color=orange, layers=ratio]
tri_LO = segment(L, O) [color=orange, layers=ratio]

target = line(P_1, Q_1) [color=purple, layers=linegoal]
