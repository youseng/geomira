@version 2
@writeup "## IMO 2008 P6\n\nLet $ABCD$ be a convex quadrilateral with $|BA| \\ne |BC|$. Denote the incircles of triangles $ABC$ and $ADC$ by $\\omega_1$ and $\\omega_2$ respectively. Suppose that there exists a circle $\\omega$ tangent to the ray $BA$ beyond $A$ and to the ray $BC$ beyond $C$, which is also tangent to the lines $AD$ and $CD$. Prove that the common external tangents of $\\omega_1$ and $\\omega_2$ intersect on $\\omega$.\n"
@title "IMO 2008 P6 · Two diameters and a center of dilation"
@layer contacts [visible=false]
@layer touch [visible=false]
@layer first [visible=false]
@layer second [visible=false]
@layer big [visible=false]
@layer chords [visible=false]
@layer final [visible=false]
@view step_1 [layers=main,-contacts,-touch,-first,-second,-big,-chords,-final] [ask="Let the outer circle touch BA,BC at K,L and AD,CD at U,V. Where must the contacts lie along the four rays?"] [note="The circle is inside the angle at B, so U and V lie on rays AD and CD. Indeed its contacts lie on the same sides of BA and BC respectively as D. Since K lies beyond A, the tangent AD separates K from B and C. Thus V lies on the far side of AD from C, beyond D. Likewise U lies beyond D from A."]
@view step_2 [layers=main,contacts,-touch,-first,-second,-big,-chords,-final] [ask="The orders are B,A,K and B,C,L and also A,D,U and C,D,V. Which side sums agree by equal tangent lengths?"] [note="AB + AD = (BK − AK) + (AU − DU) = BK − DU. Similarly CB + CD = BL − DV. As BK = BL and DU = DV, the sums agree. Therefore AB − BC = CD − AD. This identity compares the contact lengths of the small circles on AC."]
@view step_3 [layers=main,-contacts,touch,-first,-second,-big,-chords,-final] [ask="Let the blue and teal incircles touch AC at P,Q. Why does AB − BC = CD − AD give AP = CQ?"] [note="The tangent lengths give AP = (AC + AB − BC)/2 and CQ = (AC + CD − AD)/2. They agree, so P,Q reflect in the midpoint of AC, and AB ≠ BC ensures P ≠ Q. The B-excircle of ABC touches AC at distance (AC + BC − AB)/2 from A, hence at Q. Similarly the D-excircle of ADC touches AC at P."]
@view step_4 [layers=main,-contacts,touch,first,-second,-big,-chords,-final] [ask="Let R be opposite P on the blue circle. Why does a dilation about B send R to Q?"] [note="The blue incircle and the B-excircle are both tangent to the two rays from B. Their centers are on the same bisector ray, giving a positive dilation about B. It sends the diameter perpendicular to AC to the corresponding diameter of the excircle. R is the endpoint on the B side of its center, so its image is Q, the excircle endpoint toward B. Thus B,R,Q are collinear."]
@view step_5 [layers=main,-contacts,touch,first,second,-big,-chords,-final] [ask="Similarly D,S,P are collinear for S opposite Q on the teal circle. Which point on the outer circle could align with both triples?"] [note="Take the diameter of the outer circle perpendicular to AC and call its nearer endpoint T. This circle lies beyond D in the angle opposite ADC, because the contacts U,V are beyond D. A positive dilation from B sends the blue circle to the outer one. The diameter endpoint R therefore goes to T, so B,R,Q,T lie on one line."]
@view step_6 [layers=main,-contacts,touch,first,second,big,-chords,-final] [ask="T lies on RQ. Why does the dilation from D send S to that same T?"] [note="The teal circle is inside angle ADC, while the outer one is tangent in the opposite angle at D. Thus the dilation centered at D has negative factor. It reverses the diameter direction, sending S, the endpoint farther from AC on the small circle, to T, the endpoint nearer AC on the large one. Hence D,S,P,T are collinear too."]
@view step_7 [layers=main,-contacts,touch,-first,-second,big,chords,-final] [ask="T is on RQ and PS, while RP ∥ QS. Why is the dilation from RP to QS positive?"] [note="The outer circle lies beyond the parallel to AC through D, whereas R and Q are on the other side of that parallel. Hence R,Q lie on the same ray from T. The positive dilation sending R to Q sends P to S by parallelism and collinearity. It takes diameter RP to QS, so it takes the entire blue circle to the teal circle. The factor cannot be 1 since P and S are distinct."]
@view step_8 [layers=main,-contacts,-touch,-first,-second,big,-chords,final] [ask="The two incircles correspond by a positive dilation centered at T. Which tangents meet there?"] [note="The two tangents from T to the blue circle are preserved as lines by the dilation. Each therefore also touches the teal circle. The factor is positive, so the centers lie on the same side of each tangent. These are precisely the two common external tangents, and they meet at T on the outer circle."]
# Incircles and a circle touching two side extensions

B = (-6, 0)
ω = circle((6, 0), 2.5) [color=gray, label="ω"]
D = (1.25, 0.25)
a = tangent_from(B, ω, orient(+)) [color=gray, dash=dashed]
b = tangent_from(B, ω, orient(-)) [color=gray, dash=dashed]
c = tangent_from(D, ω, orient(+)) [color=gray, dash=dashed]
d = tangent_from(D, ω, orient(-)) [color=gray, dash=dashed]
A = intersect(a, d)
C = intersect(b, c)
q = polygon(A, B, C, D)
ac = segment(A, C)
ω_1 = incircle(A, B, C) [color=blue]
ω_2 = incircle(A, D, C) [color=teal]
R = reflect(foot(center(ω_1), A, C), center(ω_1)) [color=blue, layers=first,chords]
S = reflect(foot(center(ω_2), A, C), center(ω_2)) [color=teal, label_angle=282, label_dist=8, layers=second,chords]
rp = segment(R, foot(center(ω_1), A, C)) [color=blue, layers=first,chords]
sq = segment(S, foot(center(ω_2), A, C)) [color=teal, layers=second,chords]
l = tangent(ω_1, ω_2, along(-), orient(+)) [color=purple, layers=final]
m = tangent(ω_1, ω_2, along(-), orient(-)) [color=purple, layers=final]

K = foot(center(ω), a) [color=orange, layers=contacts]
L = foot(center(ω), b) [color=orange, layers=contacts]
U = foot(center(ω), d) [color=orange, layers=contacts]
V = foot(center(ω), c) [color=orange, layers=contacts]
ak = segment(A, K) [color=blue, layers=contacts]
au = segment(A, U) [color=blue, layers=contacts]
cl = segment(C, L) [color=teal, layers=contacts]
cv = segment(C, V) [color=teal, layers=contacts]

P = foot(center(ω_1), A, C) [color=blue, label_angle=335, label_dist=8, layers=touch]
Q = foot(center(ω_2), A, C) [color=teal, label_angle=155, label_dist=11, layers=touch]
ap = segment(A, P) [color=blue, layers=touch]
cq = segment(C, Q) [color=teal, layers=touch]

bq = line(B, Q) [color=blue, dash=dashed, layers=first]

dp = line(D, P) [color=teal, dash=dashed, layers=second]

O = center(ω) [color=orange, layers=big]
T = intersect(perp(O, line(A, C)), ω, near(foot(O, A, C))) [color=orange, layers=big]
ot = segment(O, T) [color=orange, layers=big]

c_RT = segment(R, T) [color=purple, layers=chords]
c_PT = segment(P, T) [color=purple, layers=chords]
