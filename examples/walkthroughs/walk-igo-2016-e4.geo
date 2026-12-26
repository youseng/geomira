@version 2
@writeup "## IGO 2016 Elementary P4\n\nIn a right-angled triangle $ABC$ ($\\angle A = 90^\\circ$), the perpendicular bisector of $BC$ intersects the line $AC$ in $K$ and the perpendicular bisector of $BK$ intersects the line $AB$ in $L$. If the line $CL$ be the internal bisector of angle $C$, find all possible values for angles $B$ and $C$.\n"
@title "IGO 2016 Elementary P4 · Keep both positions of K"
@layer base [visible=true]
@layer equal [visible=false]
@layer legs [visible=false]
@layer foot [visible=false]
@layer other [visible=false]
@view start [layers=main,base,-equal,-legs,-foot,-other] [ask="Write β=∠B and γ=∠C. Why must K be on ray CA, and why could assuming K is between C and A lose an answer?"] [note="The first perpendicular bisector gives BK=CK. Beyond C we would have BK>AK>CK. But K can be on either side of A along ray CA. If K=A, then L is the midpoint of AB and the angle bisector theorem would give CA=CB, which is impossible."]
@view first [layers=main,base,equal,-legs,-foot,-other] [ask="Since BK=CK, we have ∠CBK=γ. What is ∠LBK if the order of rays BA and BK is unknown?"] [note="The internal bisector meets AB between A and B. Both rays BA and BK lie on the same side of BC. Therefore δ=∠LBK=|β−γ|. Keeping the absolute value is what allows for K beyond A."]
@view second [layers=main,base,equal,legs,-foot,-other] [ask="LB=LK. How does the exterior angle ALK depend on the base angle δ of triangle BLK?"] [note="The two base angles at B and K are δ, so ∠ALK=2δ. To use the bisector from C we now need a second way to measure the very same angle."]
@view foot [layers=main,base,-equal,legs,foot,-other] [ask="Drop LT perpendicular to BC. Why are right triangles LAK and LTB congruent, and what is ∠BLT?"] [note="L lies on the angle bisector, so LA=LT. The hypotenuses LK and LB are equal. Congruence gives ∠ALK=∠BLT=90°−β=γ."]
@view cases [layers=main,base,equal,legs,foot,-other] [ask="We have 2|90°−2γ|=γ. Which two ordered pairs (β,γ) result?"] [note="For γ<45° we get 180°−4γ=γ, giving (54°,36°). For γ>45° we get 4γ−180°=γ, giving (30°,60°). The first pair is shown."]
@view reverse [layers=main,-base,-equal,-legs,-foot,other] [ask="Here K′ is beyond A in the second case. How do we check that both pairs really give an internal bisector?"] [note="Construct K from BK=CK for either pair. The angle between BA and BK is δ=γ/2<45°, so in right triangle BAK we have AK<AB. The perpendicular bisector of BK therefore crosses the interior of AB at L. Drop LT perpendicular to BC. Then ∠ALK=2δ=γ=∠BLT. With LK=LB the two right triangles are congruent, giving LA=LT. Since L lies inside ∠C, CL is its internal bisector."]
# Two perpendicular bisectors in a right triangle

A = (0, 0)
B = (7, 0)
C = homothety(rotate(B, A, 90), A, sqrt(1 + 2 / sqrt(5))) [layers=base]
abc = polygon(A, B, C) [layers=base]
r = mark_right(B, A, C) [layers=base]
g = perp_bisector(B, C) [color=blue, layers=base]
K = intersect(g, line(A, C)) [layers=base]
s_1 = segment(B, K) [color=gray, layers=base]
h = perp_bisector(B, K) [color=teal, layers=base]
L = intersect(h, line(A, B)) [layers=base]
s_2 = segment(C, L) [color=purple, layers=base]
u = mark_angle(A, C, L) [color=purple, layers=base]
v = mark_angle(L, C, B) [color=purple, layers=base]
M = midpoint(B, C) [hidden]
N = midpoint(B, K) [hidden]

bk1 = mark_segment(B, K) [color=blue, layers=equal]
ck1 = mark_segment(C, K) [color=blue, layers=equal]

lk = segment(L, K) [color=orange, layers=legs]
bl1 = mark_segment(B, L, 2) [color=teal, layers=legs]
kl1 = mark_segment(K, L, 2) [color=teal, layers=legs]

T = foot(L, B, C) [layers=foot]
lt = segment(L, T) [color=orange, layers=foot]
tsq = mark_right(L, T, B) [color=teal, layers=foot]

C' = homothety(rotate(B, A, 90), A, 1 / sqrt(3)) [layers=other]
p = polygon(A, B, C') [layers=other]
g' = perp_bisector(B, C') [color=blue, layers=other]
K' = intersect(g', line(A, C')) [layers=other]
ak2 = segment(A, K') [color=gray, layers=other]
bk2 = segment(B, K') [color=gray, layers=other]
h' = perp_bisector(B, K') [color=teal, layers=other]
L' = intersect(h', line(A, B)) [layers=other]
cl2 = segment(C', L') [color=purple, layers=other]
lk2 = segment(L', K') [color=orange, layers=other]
T' = foot(L', B, C') [layers=other]
lt2 = segment(L', T') [color=orange, layers=other]
tsq2 = mark_right(L', T', B) [color=teal, layers=other]
u2 = mark_angle(A, C', L') [color=purple, layers=other]
v2 = mark_angle(L', C', B) [color=purple, layers=other]
