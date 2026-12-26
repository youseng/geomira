@version 2
@writeup "## IGO 2024 Elementary P3\n\nInside a convex quadrilateral $ABCD$ with $BC>AD$, a point $T$ is chosen. $S$ lies on the segment $AT$ such that $DT = BC, \\angle TSD = 90^\\circ$. Prove that if $\\angle DTA + \\angle TAB + \\angle ABC = 180^\\circ$, then $AB + ST \\geqslant CD + AS$.\n"
@title "IGO 2024 Elementary P3 · Transport the equal length to A"
@layer parallelism [visible=false]
@layer congruence [visible=false]
@layer axis [visible=false]
@layer route [visible=false]
@view read [layers=main,-parallelism,-congruence,-axis,-route] [ask="The goal says CD≤AB+(ST−AS). Why is the difference ST−AS positive?"] [note="The two right triangles with common altitude DS give ST²−AS²=DT²−AD². This is positive since DT=BC>AD. To build a path from C to D, look for a point K with CK=AB and DK=ST−AS."]
@view shift [layers=main,parallelism,-congruence,-axis,-route] [ask="Make ABCK a parallelogram. We get CK=AB and AK=BC=DT. How does ∠KAB compare with ∠ABC?"] [note="The angles are supplementary. The given sum now reads ∠KAB=∠TAB+∠DTA. In the half-plane above AB containing C and D, this places AK beyond AT and gives ∠KAT=∠DTA."]
@view match [layers=main,parallelism,congruence,-axis,-route] [ask="We have AK=DT and ∠KAT=∠DTA. What reflection exchanges A with T and K with D?"] [note="Reflect across the perpendicular bisector of AT. It takes the ray AK to TD, since D and K are on the same side of AT and the angles with AT are equal. The equal lengths then send K to D."]
@view feet [layers=main,parallelism,-congruence,axis,-route] [ask="If S′ is the foot of K on AT, where is S′ on the segment? How does DK compare with SS′?"] [note="Reflection swaps the feet S and S′, so TS′=AS. Because ST>AS, the order along AT is A,S,S′,T, allowing S=A at the endpoint. D and K have equal heights over AT, so DK=SS′=ST−AS."]
@view combine [layers=main,parallelism,-congruence,axis,route] [ask="We built CK=AB and DK=ST−AS. Which triangle inequality now gives the desired result?"] [note="Use CD≤CK+KD=AB+ST−AS. Adding AS to both sides yields CD+AS≤AB+ST. The two projections supply exactly the missing part of this path."]
@view check [layers=main,parallelism,-congruence,-axis,route] [ask="If BC>AD were dropped, which sign in the argument would require attention?"] [note="The reflection would still give DK=|ST−AS|. Only DT=BC>AD let us remove the absolute value with the sign needed for the inequality. The geometric comparison alone would not justify that step."]
# An interior point and a perpendicular in a quadrilateral

A = (-4, 0)
B = (4, 0)
D = (-5, 4.5)
T = (2, 3.5)
S = foot(D, A, T)
α = angle(D, T, A) + angle(T, A, B)
C = rotate(divide(B, A, dist(D, T) / dist(A, B)), B, α - 180)
q = polygon(A, B, C, D)
at = segment(A, T) [color=blue]
dt = segment(D, T) [color=teal]
ds = segment(D, S) [color=gray]
s = mark_right(T, S, D)
u = mark_segment(D, T)
v = mark_segment(B, C)

K = translate(A, B, C) [color=orange, layers=parallelism]
ak = segment(A, K) [color=orange, layers=parallelism]
ck = segment(C, K) [color=orange, layers=parallelism]
claim CK = AB
claim AK = DT

adt = polygon(A, D, T) [color=teal, layers=congruence]
tka = polygon(T, K, A) [color=orange, layers=congruence]
claim angle(K, A, T) = angle(D, T, A)

bis = perp_bisector(A, T) [color=gray, dash=dashed, layers=axis]
S' = foot(K, A, T) [color=orange, layers=axis]
ks = segment(K, S') [color=orange, layers=axis]
ss = segment(S, S') [color=purple, width=2, layers=axis]
claim AS = TS'
claim DS = KS'

kd = segment(K, D) [color=purple, width=2, layers=route]
claim DK = SS'
