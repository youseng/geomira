@version 2
@writeup "## China TST 2019 P17\n\nIn $\\Delta ABC$, $AD \\perp BC$ at $D$. $E,F$ lie on line $AB$, such that $BD=BE=BF$. Let $I,J$ be the incenter and $A$-excenter. Prove that there exist two points $P,Q$ on the circumcircle of $\\Delta ABC$ , such that $PB=QC$, and $\\Delta PEI \\sim \\Delta QFJ$ .\n"
@title "China TST 2019 P17 · Choosing a reflected pair on the circumcircle"
@layer centers [visible=true]
@layer axis [visible=false]
@layer edge [visible=false]
@layer search [visible=false]
@layer pair [visible=false]
@layer sides [visible=false]
@view step_1 [layers=main,centers,-axis,-edge,-search,-pair,-sides] [ask="Use B = 0 and C = 1 in complex coordinates. Which reflection would guarantee PB = QC before we tackle similarity?"] [note="Take Q = 1−P* where * means conjugation. This is reflection in the perpendicular bisector of BC and preserves the circumcircle. We use the contact order shown. More generally give BE the signed length AB cos B along BA, taking BF opposite. Thus E is nearer A when B is acute. The order matters."]
@view step_2 [layers=main,centers,axis,-edge,-search,-pair,-sides] [ask="Set u = tan(B/2), v = tan(C/2), s = u+v, w = 1−uv. Reflect the axes if needed to put A above BC. Why are I = v(1+iu)/s and J = (u−i)/s?"] [note="The two lines to I have slopes u and −v, giving the first formula. The external bisectors to J have slopes −1/u and 1/v, giving the second. Also w > 0 as B+C < 180°. Use i for the imaginary unit."]
@view step_3 [layers=main,-centers,axis,edge,-search,-pair,-sides] [ask="Let z = (1+iu)/(1−iu), the unit direction of BA. What is E? How do E−I and F−J compare?"] [note="The sine rule gives AB = v(1+u²)/(sw), using sin(B+C) = 2sw/[(1+u²)(1+v²)]. Thus E = zv(1−u²)/(sw) and F = −E. Put d = u−v. Subtracting the centre coordinates gives E−I = iuv z(w+id)/(sw) and F−J = i z(w−id)/(sw)."]
@view step_4 [layers=main,-centers,-axis,edge,search,-pair,-sides] [ask="For similar triangles try P = I+λ(E−I), Q = J+λ(F−J). How does the reflection condition give λ?"] [note="Substitute into Q+P* = 1. The constant term J+I*−1 is −i(1+uv)/s, leaving λz−uvλ*z* = w(1+uv)/(w−id). A suitable solution is λ = w(w−is)/(w²+d²). To check, use z(w−is) = (1+iu)(1−iv) = 1+uv+id. Then the left side reduces to w(1+uv)(w+id)/(w²+d²). This λ has nonzero imaginary part, so the triangles are nondegenerate. To construct the pair, compose the direct similarity taking E,I to F,J with reflection in the perpendicular bisector of BC. Its scale is 1/(uv)>1. Its square is a homothety with a unique fixed point P, also fixed by the original map since the two maps commute. This description works on either side of BC."]
@view step_5 [layers=main,-centers,axis,-edge,-search,pair,-sides] [ask="After substitution P = v(w+is)/[s(w−id)]. Which circle test will show it lies on ABC?"] [note="A point X off BC lies on ABC precisely when |X|²−Re X = cot A · Im X. Indeed the circumcentre is (1/2,cot(A)/2). Here cot A = (s²−w²)/(2sw) by the half-angle formula for B+C."]
@view step_6 [layers=main,-centers,-axis,-edge,-search,pair,sides] [ask="Rationalize P to get real and imaginary numerators w²−sd and 2uw with common factor v/[s(w²+d²)]. Does the test hold?"] [note="Subtracting Re P from |P|² and cancelling that common factor gives v(w²+s²)/s−w²+sd = u(s²−w²)/s. This is exactly 2uw cot A. Thus P is on the circle, and by reflection Q is too. The same nonreal λ supplied both triangles with the required similarity and matching labels."]
@view step_7 [layers=main,centers,axis,-edge,-search,pair,sides] [ask="What happens when AB = AC? Does swapping E and F preserve the construction?"] [note="Then u = v and this construction gives P = Q = A. Distinct P,Q cannot always be required. To see the order issue use A=4i, B=−3, C=3, I=3i/2, J=−6i, E=(−6+12i)/5, F=(−24−12i)/5. For each of the two similarity orientations solve Q = J+(F−J)λ with λ = (P−I)/(E−I) or its conjugate. Chord equality requires either Q=−P* or Q=O+(P−O)(C−O)/(B−O) with O=7i/8. These are four linear systems over the reals. Their only on-circle result is P=Q=4i. After swapping E,F none gives an on-circle pair. Thus the order and possible coincidence are substantive conventions."]
# An altitude and two points at equal distances on a sideline
# Source: https://artofproblemsolving.com/community/c6h1812084p12076519
# Test 3, Day 2, Problem 5.

A = (-1.25, 5.8)
B = (-4, 0)
C = (4, 0)
abc = polygon(A, B, C)
ω = circumcircle(A, B, C) [color=blue]
D = foot(A, B, C)
ad = segment(A, D)
r = mark_right(A, D, translate(D, B, C))
# Take the signed order of E,F explained in the lesson.
# The labels coalesce at a right B. In the isosceles case P = Q = A is allowed.
E = divide(B, A, cos(angle(A, B, C)))
F = reflect(E, B)
ae = segment(A, E) [color=gray, dash=dashed]
af = segment(A, F) [color=gray, dash=dashed]
I = incenter(A, B, C) [color=teal]
J = excenter(A, B, C) [color=teal]
u = circle(I, foot(I, B, C)) [color=teal, dash=dashed, layers=centers]
v = circle(J, foot(J, B, C)) [color=teal, dash=dashed, layers=centers]

bis = perp_bisector(B, C) [color=orange, dash=dashed, layers=axis]
bis_BI = segment(B, I) [color=orange, layers=axis]
bis_CI = segment(C, I) [color=orange, layers=axis]
bis_BJ = segment(B, J) [color=orange, layers=axis]
bis_CJ = segment(C, J) [color=orange, layers=axis]

edge_EI = segment(E, I) [color=orange, layers=edge]
edge_FJ = segment(F, J) [color=orange, layers=edge]

search_IJ = segment(I, J) [color=purple, layers=search]
search_EI = segment(E, I) [color=purple, layers=search]
search_FJ = segment(F, J) [color=purple, layers=search]

t = compose(reflect(bis), spiral(E, I, F, J)) [layers=pair]
t2 = compose(t, t) [layers=pair]
P = spiral_center(E, I, apply(t2, E), apply(t2, I)) [color=orange, label_angle=155, label_dist=12, layers=pair]
Q = reflect(P, bis) [color=purple, label_angle=25, label_dist=12, layers=pair]

one_PE = segment(P, E) [color=orange, layers=sides]
one_PI = segment(P, I) [color=orange, layers=sides]
one_EI = segment(E, I) [color=orange, layers=sides]
two_QF = segment(Q, F) [color=purple, layers=sides]
two_QJ = segment(Q, J) [color=purple, layers=sides]
two_FJ = segment(F, J) [color=purple, layers=sides]

claim on(P, ω)
claim on(Q, ω)
claim PB = QC
claim similar(P, E, I, Q, F, J)
