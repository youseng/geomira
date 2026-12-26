@version 2
@writeup "## EGMO 2023 P2\n\nWe are given an acute triangle $ABC$. Let $D$ be the point on its circumcircle such that $AD$ is a diameter. Suppose that points $K$ and $L$ lie on segments $AB$ and $AC$, respectively, and that $DK$ and $DL$ are tangent to circle $AKL$.\n\nShow that line $KL$ passes through the orthocentre of $ABC$.\nThe orthocentre of a triangle is the point of intersection of its altitudes.\n"
@title "EGMO 2023 P2 · Two triangles a quarter turn apart"
@layer box [visible=false]
@layer chord [visible=false]
@layer second [visible=false]
@layer pair [visible=false]
@layer cut [visible=false]
@layer finish [visible=false]
@view step_1 [layers=main,-box,-chord,-second,-pair,-cut,-finish] [ask="AD is a diameter. What two right angles can we draw to bring the altitudes of ABC into view?"] [note="Thales gives DB ⟂ AB and DC ⟂ AC. The orthocentre H lies on the perpendicular to AC through B and on the perpendicular to AB through C. These parallel pairs turn the difficult point H into the fourth vertex of a parallelogram."]
@view step_2 [layers=main,box,-chord,-second,-pair,-cut,-finish] [ask="Why is DBHC a parallelogram? Which two sides of triangle DBH now have known directions?"] [note="BH ∥ DC and CH ∥ DB, so BH = DC. The sides DB and BH are perpendicular to AK and AL respectively. This suggests testing whether DBH and KAL are similar. We need to compare DB/AK with DC/AL, which is where the tangencies will enter."]
@view step_3 [layers=main,box,chord,-second,-pair,-cut,-finish] [ask="DB = DK sin ∠DKA. How does the tangent at K connect that sine to the length AK?"] [note="The distance from D to the line AK is DB. The tangent–chord theorem makes ∠DKA equal or supplementary to ∠KLA. The extended sine rule on AKL, of circumradius r, gives sin ∠DKA = AK/(2r). Thus DB/AK = DK/(2r). This distance argument also covers B = K."]
@view step_4 [layers=main,box,-chord,second,-pair,-cut,-finish] [ask="Likewise DC/AL = DL/(2r). With DK = DL, why are DBH and KAL directly similar?"] [note="DB/AK = BH/AL. Also ∠DBH = 180° − ∠BDC = ∠BAC = ∠KAL, using the parallelogram and the cyclic quadrilateral ABDC. These angles have the same orientation as BD ⟂ AK and BH ⟂ AL and the angles are acute. Hence SAS gives direct similarity."]
@view step_5 [layers=main,-box,-chord,-second,pair,-cut,-finish] [ask="The similarity takes KA to DB by a quarter turn and a scaling. What follows about DH relative to KL?"] [note="The same map takes KL to DH. Hence DH ⟂ KL and DH = KL·DK/(2r). This is promising because the equal tangents from D put D on the perpendicular bisector of KL. We need only compare DH to the distance from D to KL."]
@view step_6 [layers=main,-box,-chord,-second,pair,cut,-finish] [ask="Let M be the midpoint of KL. Why does DM = DK sin ∠DKL give exactly the length DH?"] [note="As DK = DL, DM is the perpendicular to KL. The tangent–chord theorem on chord KL gives sin ∠DKL = sin ∠KAL = KL/(2r). Thus DM = DK·KL/(2r) = DH. The two points lie on one line through D, leaving a sign to check."]
@view step_7 [layers=main,box,-chord,-second,-pair,cut,finish] [ask="M and H lie on the perpendicular to KL through D, with DM = DH. Why are they on the same ray?"] [note="In the acute triangle the orthocentre is inside ABC. M lies in ABC as well, while D is across BC from A, on the opposite arc of BC. Thus H and M are on the same ray from D. In fact the orthocentre bisects the chord KL."]
# A diameter and two tangents from its endpoint

A = (0, 5)
D = (0, -5)
O = midpoint(A, D) [hidden]
Γ = circle(O, A) [color=blue]
J = (0.9, 2.4) [hidden]
ω = circle(J, A) [color=teal]
# Both contact radii are perpendicular to the tangents from D.
m = circle(midpoint(J, D), D) [hidden]
K = intersect(m, ω, orient(+))
L = intersect(m, ω, other(K))
B = intersect(Γ, line(A, K), other(A))
C = intersect(Γ, line(A, L), other(A))
abc = polygon(A, B, C)
H = orthocenter(A, B, C) [color=purple, layers=box,pair]
g = segment(D, K) [color=teal]
h = segment(D, L) [color=teal]
s = segment(A, D) [color=gray, dash=dashed]
k = line(K, L) [color=purple, dash=dashed, layers=finish]

c_DB = segment(D, B) [color=orange, layers=box]
c_DC = segment(D, C) [color=orange, layers=box]
c_CH = segment(C, H) [color=orange, layers=box]
c_HB = segment(H, B) [color=orange, layers=box]
r_DBA = mark_right(D, B, A) [color=teal, layers=box]
r_DCA = mark_right(D, C, A) [color=teal, layers=box]

tri_KA = segment(K, A) [color=blue, layers=chord]
tri_AL = segment(A, L) [color=blue, layers=chord]
tri_KL = segment(K, L) [color=blue, layers=chord]
m_DKA = mark_angle(D, K, A) [color=orange, layers=chord]
m_KLA = mark_angle(K, L, A) [color=orange, layers=chord]

tri2_KA = segment(K, A) [color=teal, layers=second]
tri2_AL = segment(A, L) [color=teal, layers=second]
tri2_KL = segment(K, L) [color=teal, layers=second]
m_DLA = mark_angle(D, L, A) [color=orange, layers=second]
m_LKA = mark_angle(L, K, A) [color=orange, layers=second]

bh_DB = segment(D, B) [color=orange, layers=pair]
bh_BH = segment(B, H) [color=orange, layers=pair]
bh_HD = segment(H, D) [color=orange, layers=pair]
ka_KA = segment(K, A) [color=teal, layers=pair]
ka_AL = segment(A, L) [color=teal, layers=pair]
ka_LK = segment(L, K) [color=teal, layers=pair]

bis = perp_bisector(K, L) [color=purple, dash=dashed, layers=cut]

eq_HK = segment(H, K) [color=purple, layers=finish]
eq_HL = segment(H, L) [color=purple, layers=finish]
eq_DH = segment(D, H) [color=purple, layers=finish]
r_DHK = mark_right(D, H, K) [color=teal, layers=finish]
