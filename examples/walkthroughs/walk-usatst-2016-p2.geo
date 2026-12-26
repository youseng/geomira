@version 2
@writeup "## USA TST 2016 P2\n\nLet $ABC$ be a scalene triangle with circumcircle $\\Omega$, and suppose the incircle of $ABC$ touches $BC$ at $D$. The angle bisector of $\\angle A$ meets $BC$ and $\\Omega$ at $K$ and $M$. The circumcircle of $\\triangle DKM$ intersects the $A$-excircle at $S_1, S_2$, and $\\Omega$ at $T \\neq M$. Prove that line $AT$ passes through either $S_1$ or $S_2$.\n"
@title "USA TST 2016 P2 · Reflecting the opposite contact"
@layer touch [visible=false]
@layer reflection [visible=false]
@layer cyclic [visible=false]
@layer swap [visible=false]
@layer answer [visible=false]
@view step_1 [layers=main,-touch,-reflection,-cyclic,-swap,-answer] [ask="Call the contact of the A-excircle with BC E. How are D and E related, and why is M equidistant from them?"] [note="Write a,b,c for the sides opposite A,B,C and s for the semiperimeter. Equal tangents give BD = s−b = CE. Thus D and E reflect in the perpendicular bisector of BC. M lies on that axis because the bisector through A cuts the arc BC in half."]
@view step_2 [layers=main,touch,-reflection,-cyclic,-swap,-answer] [ask="Reflect E in AM to S. Which two circles already contain S?"] [note="The excentre J lies on AM, so reflection preserves the excircle. Also MS = ME = MD. Thus S belongs to the circle centred at M through D and E. This gives S without choosing one of the two given intersections yet."]
@view step_3 [layers=main,touch,reflection,-cyclic,-swap,-answer] [ask="Use the angle at the centre M. Which angle equals ∠KDS modulo 180°?"] [note="With directed angles, ∠KDS = ∠EDS = ½∠EMS = ∠KMS because MK reflects ME to MS. Here the central angle is directed modulo 360°. No contacts coincide with K in a scalene triangle, since BK = ac/(b+c) differs from s−b and s−c. The two symmetry axes through M are distinct, so S differs from D and E."]
@view step_4 [layers=main,-touch,reflection,cyclic,-swap,-answer] [ask="Thus S lies on both the excircle and DKM. What does inversion about A with power AB·AC do to the line BC?"] [note="It sends B to the point on AB at distance AC and C to the point on AC at distance AB. These are the reflections of C and B in AM. Thus the image of BC is the reflection of the original circumcircle across AM, passing through A."]
@view step_5 [layers=main,-touch,-reflection,cyclic,swap,-answer] [ask="K inverts to M. Why does this inversion preserve the circle DKM, and where does it send S?"] [note="Since K is on the axis, its inverse is the non-A intersection of the reflected circumcircle with that axis, namely M. Hence AK·AM = AB·AC is the power of A with respect to DKM. Inversion therefore preserves this circle. Since S is the reflection of E, it belongs to the reflected line BC, whose image is the original circumcircle."]
@view step_6 [layers=main,-touch,-reflection,-cyclic,swap,answer] [ask="The inverse of S lies on both circumcircles. How do we know that it is T, and which intersection is S here?"] [note="Only K inverts to M, and S differs from K. The image must be T. Inversion preserves each ray from A, so AS passes through T. S is S₂ in this figure. Its index is immaterial since the construction began at the excircle contact."]
# An angle bisector, an excircle and two circumcircles
# Source: https://web.evanchen.cc/exams/IMO-2016-TST.pdf

A = (-5.5, -4.5)
B = (0, -4) [label_angle=255, label_dist=8]
C = (0, 4)
abc = polygon(A, B, C)
Ω = circumcircle(A, B, C) [color=gray, label="Ω"]
I = incenter(A, B, C) [hidden]
D = foot(I, B, C) [label_angle=195, label_dist=8]
w = circle(I, D) [color=gray]
K = intersect(bisector(B, A, C), segment(B, C)) [label_angle=120, label_dist=6]
M = intersect(line(A, K), Ω, other(A))
am = segment(A, M)
u = circumcircle(D, K, M) [color=blue]
J = excenter(A, B, C) [color=orange, layers=touch,reflection]
v = circle(J, foot(J, B, C)) [color=teal]
S_1 = intersect(u, v, near(M)) [label_angle=100, label_dist=6]
S_2 = intersect(u, v, other(S_1)) [label_angle=270, label_dist=10]
T = intersect(u, Ω, other(M)) [label_angle=295, label_dist=10]
at = line(A, T) [color=purple, layers=answer]

E = foot(J, B, C) [color=orange, label_angle=200, label_dist=6, layers=touch]
touch_JE = segment(J, E) [color=orange, layers=touch]
touch_ME = segment(M, E) [color=orange, layers=touch]
touch_MD = segment(M, D) [color=orange, layers=touch]

mirror = circle(M, D) [color=orange, layers=reflection]
ref_ES_2 = segment(E, S_2) [color=orange, layers=reflection]
ref_MS_2 = segment(M, S_2) [color=orange, layers=reflection]
ref_JS_2 = segment(J, S_2) [color=orange, layers=reflection]

cyc_DS_2 = segment(D, S_2) [color=teal, layers=cyclic]
cyc_KS_2 = segment(K, S_2) [color=teal, layers=cyclic]

mirrorline = line(K, S_2) [color=teal, dash=dashed, layers=swap]
inv_AK = segment(A, K) [color=teal, layers=swap]
inv_KM = segment(K, M) [color=teal, layers=swap]

answer_AS_2 = segment(A, S_2) [color=purple, layers=answer]
