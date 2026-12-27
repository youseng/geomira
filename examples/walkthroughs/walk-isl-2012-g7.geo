@version 2
@writeup "## ISL 2012 G7\n\nLet $ABCD$ be a convex quadrilateral with non-parallel sides $BC$ and $AD$. Assume that there is a point $E$ on the side $BC$ such that the quadrilaterals $ABED$ and $AECD$ are circumscribed.\n\nProve that there is a point $F$ on the side $AD$ such that the quadrilaterals $ABCF$ and $BCDF$ are circumscribed if and only if $AB$ is parallel to $CD$.\n"
@title "ISL 2012 G7 · Comparing two candidate tangent points"
@layer centres [visible=false]
@layer apex [visible=false]
@layer legs [visible=false]
@layer first [visible=false]
@layer second [visible=false]
@layer leftPair [visible=false]
@layer rightPair [visible=false]
@layer result [visible=false]
@view step_1 [layers=main,-centres,-apex,-legs,-first,-second,-leftPair,-rightPair,-result] [ask="If F exists, which of the two given incircles must serve ABCF? Which must serve BCDF?"] [note="ABCF shares the two full angles at A,B with ABED. Their bisectors fix the same blue incenter I, and the common sides fix the radius. Likewise BCDF must use the teal circle with center J. Thus we need the other tangent from C to the blue circle and the other tangent from B to the teal circle to meet AD at the same point."]
@view step_2 [layers=main,centres,apex,-legs,-first,-second,-leftPair,-rightPair,-result] [ask="Let O = AD ∩ BC. Order the rays O,A,D and O,B,E,C. What do the two centers have in common?"] [note="Reverse A,D and B,C together if necessary to obtain this order. Both circles touch the two rays of the angle at O, so I,J are on its bisector. Let m = OI, n = OJ, and k be the cosine of half the angle at O. For the blue circle the two contacts with the rays are distance mk from O. Segment AB cuts off O before these contacts, while DE cuts across beyond them. The teal circle similarly has AE before and CD beyond its contacts."]
@view step_3 [layers=main,centres,apex,legs,-first,-second,-leftPair,-rightPair,-result] [ask="A transverse tangent to the blue circle cuts the rays at distances x,y. Why is its length |x + y − 2mk|?"] [note="For a tangent before the two contacts, its length is (mk − x) + (mk − y) by equal tangent lengths. Beyond them the signs reverse. Square and compare with the cosine rule, using cos ∠AOB = 2k² − 1. This gives m(x + y) = k(m² + xy). Thus y = fₘ(x) = m(x − mk)/(kx − m). The converse works too on either side of the contacts. Put h = |x − mk| and j = |y − mk|. The endpoint distances to I have squares equal to the squared radius plus h² and j² respectively. Since the segment length is h + j, the point dividing it into lengths h and j is the perpendicular foot from I, at distance one radius. This gives a tangent. Use n instead of m for the teal circle."]
@view step_4 [layers=main,centres,apex,-legs,first,-second,-leftPair,-rightPair,-result] [ask="Why is fₘ decreasing on each branch? Apply the teal rule to the tangent from B meeting AD at R."] [note="The positive branches are 0 < x < mk and x > m/k, since the numerator and denominator need equal signs. Each maps into itself. Subtracting two values gives a numerator m²(k² − 1) times the input difference over a positive denominator, so order reverses. Write a,b,c,d,e for OA,OB,OC,OD,OE. Since b < e < nk, the tangent from B gives r = OR = fₙ(b) > fₙ(e) = a, and r < nk < d. Thus R is on AD."]
@view step_5 [layers=main,centres,apex,-legs,-first,second,-leftPair,-rightPair,-result] [ask="The other tangent from C to the blue circle meets AD at S. Why is a < OS < d?"] [note="Write s = OS. We have c > e > m/k, so s = fₘ(c) < fₘ(e) = d and s > m/k > a. Each candidate therefore forms a circumscribed quadrilateral with the corresponding circle. To compare them put p = mn. Substitution in the two formulas gives fₙ(p/x) = p/fₘ(x). The reciprocal map x ↦ p/x takes either blue branch onto the opposite teal branch."]
@view step_6 [layers=main,centres,apex,-legs,first,-second,leftPair,-rightPair,-result] [ask="Use fₙ(p/x) = p/fₘ(x). If bd < p, what does comparing b with p/d tell us about er?"] [note="Since b < p/d, both on the near teal branch, decreasing order gives r = fₙ(b) > fₙ(p/d) = p/fₘ(d) = p/e. Thus er > p. In general, pair a blue transversal with a teal transversal on opposite branches. If the product of one chosen pair of endpoint distances is below p, the product of the remaining two is above p. Equality is preserved."]
@view step_7 [layers=main,centres,apex,-legs,-first,second,-leftPair,rightPair,-result] [ask="If bd < p, apply the product rule first to AB and CD, then to CS and AE. Where do ac and es lie relative to p?"] [note="The blue near tangent AB and teal far tangent CD give ac > p. The blue far tangent CS and teal near tangent AE then give es < p. In this case er > p > es, hence r ≠ s. Reversing all inequalities handles bd > p. If bd = p, all four products er, bd, ac, es equal p."]
@view step_8 [layers=main,centres,apex,-legs,-first,-second,-leftPair,-rightPair,result] [ask="Why do the two candidates agree exactly when ac = bd? Translate that equality back into a statement about AB and CD."] [note="The strict cases give both r ≠ s and ac ≠ bd. The equality case gives r = s and ac = bd. Finally ac = bd means OA/OD = OB/OC, equivalent by similarity to AB ∥ CD. In that case R = S is the required F. The figure illustrates this equality case."]

U = (-13, 0) [hidden]
E = (0, 0)
m = line(U, E) [hidden]
# Keep 0 < angleHalf < 90, B–E–C and all eight contacts on the sides.
# R is the first candidate for F. Check R = S before showing the last view.
angleHalf = param(0, 90, 22.20765429859649)
bMove = rotate(ray(U, E), U, angleHalf) [hidden]
n = rotate(m, U, 2*angleHalf) [hidden]

I = on(bMove, 0.8140773264814125) [layers=centres]
J = on(bMove, 1.2211159897221189) [layers=centres]
u = circle(I, foot(I, m)) [color=blue]
v = circle(J, foot(J, m)) [color=teal]
D = intersect(n, tangent_from(E, u, far_from(foot(I, m))))
A = intersect(n, tangent_from(E, v, far_from(foot(J, m))))
B = intersect(m, tangent_from(A, u, far_from(foot(I, n))))
C = intersect(m, tangent_from(D, v, far_from(foot(J, n))))
q = polygon(A, B, C, D)
s_1 = segment(A, E) [color=teal]
s_2 = segment(D, E) [color=blue]

O = intersect(line(A, D), line(B, C)) [color=purple, layers=apex]
od = segment(O, D) [color=gray, layers=apex]
oc = segment(O, C) [color=gray, layers=apex]
oj = segment(O, J) [color=purple, dash=dashed, layers=apex]

t1 = segment(I, foot(I, m)) [color=orange, layers=legs]
t2 = segment(I, foot(I, n)) [color=orange, layers=legs]
t3 = segment(I, foot(I, line(A, B))) [color=orange, layers=legs]
ab = segment(A, B) [color=blue, layers=legs]

R = intersect(n, tangent_from(B, v, far_from(foot(J, m)))) [color=teal, layers=first]
br = segment(B, R) [color=teal, layers=first]

S = intersect(n, tangent_from(C, u, far_from(foot(I, m)))) [color=blue, layers=second]
cs = segment(C, S) [color=blue, layers=second]

c_DE = segment(D, E) [color=orange, layers=leftPair]

d_AE = segment(A, E) [color=orange, layers=rightPair]
d_AB = segment(A, B) [color=orange, layers=rightPair]
d_CD = segment(C, D) [color=orange, layers=rightPair]

F = intersect(n, tangent_from(B, v, far_from(foot(J, m)))) [color=orange, layers=result]
bf = segment(B, F) [color=teal, layers=result]
cf = segment(C, F) [color=blue, layers=result]
abPar = segment(A, B) [color=orange, layers=result]
cdPar = segment(C, D) [color=orange, layers=result]
