@version 2
@writeup "## ISL 2014 G4\n\nConsider a fixed circle $\\Gamma$ with three fixed points $A$, $B$, and $C$ on it. Also, let us fix a real number $\\lambda\\in(0,1)$. For a variable point $P\\notin\\{A,B,C\\}$ on $\\Gamma$, let $M$ be the point on the segment $CP$ such that $CM=\\lambda\\cdot CP$. Let $Q$ be the second point of intersection of the circumcircles of the triangles $AMP$ and $BMC$.\n\nProve that as $P$ varies, the point $Q$ lies on a fixed circle.\n"
@title "ISL 2014 G4 · Fix a chord for the moving point"
@layer copy [visible=false]
@layer axes [visible=false]
@layer third [visible=false]
@layer mirror [visible=false]
@layer link [visible=false]
@layer locus [visible=false]
@view read [layers=main,-copy,-axes,-third,-mirror,-link,-locus] [ask="Move P a little, then reset. The point M always divides CP in one ratio. On which fixed chord might you copy this division?"] [note="Keep λ fixed and avoid the three named vertices. Try D on BA with BD/BA = λ. A useful target is a circle through B and D tangent to BC at B. To prove that, seek a constant directed angle (DQ,QB)."]
@view axes [layers=main,copy,axes,-third,-mirror,-link,-locus] [ask="Let X = AP ∩ BC for now. Why must M, Q and X line up? How can angle addition put X on one more circle?"] [note="AP and BC are radical axes with the original circle. Thus X has equal power to the two smaller circles, whose common chord is MQ. Now split ∠AQB at QM and move each angle to the other vertex of its circle."]
@view miquel [layers=main,-copy,axes,third,-mirror,-link,-locus] [ask="(QA,QB) = (PA,PM) + (CM,CB) = (XA,XB). Which old pair of triangles are now worth comparing?"] [note="So A,B,Q,X lie on one circle. Since A,B,C,P also lie on a circle, XPC and XBA are similar with reversed orientation. To use the fixed ratio on BA, we want a direct similarity sending P to A and C to B."]
@view flip [layers=main,copy,axes,third,mirror,-link,-locus] [ask="Reflect X to Y in the perpendicular bisector of AB. Why is XPC directly similar to YAB? Where does M go?"] [note="The reflection interchanges A and B and keeps the circle through A,B,X. Thus it reverses the orientation of XBA, as needed. Since CM/CP = BD/BA, the similarity takes M to D. In particular (XM,XP) = (YD,YA)."]
@view line [layers=main,copy,-axes,third,mirror,link,-locus] [ask="Since X,M,Q are aligned, (XM,XP) = (YQ,YA) too. What does the coincidence of these two directions tell us?"] [note="Use the chord QA in the circle through X,Y,Q,A. Comparing the two angles at Y gives Y,Q,D collinear. This construction converted a length ratio into a statement about a line through the moving point."]
@view tangent [layers=main,copy,-axes,-third,mirror,link,locus] [ask="Now (DQ,QB) = (YQ,QB) = (YA,AB) = (AB,BX). Why is the resulting circle fixed?"] [note="The middle step uses the circle through Y,Q,B,A. The last equality is the reflection. Since BX is BC, this is exactly the tangent–chord condition on BD at B. The chord and tangent determine the circle independently of P."]
@view parallel [layers=main,copy,-axes,-third,-mirror,-link,locus] [ask="What happens if AP ∥ BC and X does not exist? Can you explain that position by symmetry?"] [note="The three radical axes are parallel. The centres lie on their common perpendicular bisector of the three chords. Reflection swaps C with B, P with A and M with Q. Consequently Q = D. Other coincidences of the auxiliary construction follow by continuity where Q is defined. At a contact the two intersections merge at M. The fixed circle still contains that double point by continuity."]
# A second intersection as a point moves

O = (0, 0) [hidden]
Γ = circle(O, 5) [color=gray, label="Γ"]
A = on(Γ, 134)
B = on(Γ, 205)
C = on(Γ, 302)
P = on(Γ, 260)
# Hold 0 < λ < 1 fixed during a sweep of P. Use positions with X finite.
λ = param(0, 1, 2/5)
M = on(segment(C, P), λ)
s_1 = segment(C, P) [color=gray]
u = circumcircle(A, M, P) [color=blue]
v = circumcircle(B, M, C) [color=teal]
Q = intersect(u, v, other(M))

D = on(segment(B, A), λ) [layers=copy]
bd = segment(B, D) [color=orange, layers=copy]
cm = segment(C, M) [color=orange, layers=copy]

ap = line(A, P) [color=blue, layers=axes]
bc = line(B, C) [color=teal, layers=axes]
mq = line(M, Q) [color=purple, layers=axes]
X = intersect(ap, bc) [layers=axes]

k = circumcircle(A, B, X) [color=purple, dash=dashed, layers=third]
qa = segment(Q, A) [color=purple, layers=third]
qb = segment(Q, B) [color=purple, layers=third]

axis = perp_bisector(A, B) [color=gray, dash=dashed, layers=mirror]
Y = reflect(X, axis) [layers=mirror]
yab = polygon(Y, A, B) [color=orange, layers=mirror]

yd = line(Y, D) [color=orange, layers=link]
qd = segment(Q, B) [color=purple, layers=link]

bcline = line(B, C) [color=teal, layers=locus]
fixed = circle(intersect(perp(B, line(B, C)), perp_bisector(B, D)), B) [color=red, layers=locus]
db = segment(B, D) [color=orange, layers=locus]

claim collinear(X, M, Q)
claim on(Q, k)
claim collinear(Y, Q, D)
claim on(Q, fixed)
claim tangent(fixed, BC)
