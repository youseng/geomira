@version 2
@writeup "## IGO 2018 Advanced P2\n\nIn acute triangle $ABC, \\angle A = 45^\\circ$. Points $O,H$ are the circumcenter and the orthocenter of $ABC$, respectively. $D$ is the foot of altitude from $B$. Point $X$ is the midpoint of arc $AH$ of the circumcircle of triangle $ADH$ that contains $D$. Prove that $DX = DO$.\n"
@title "IGO 2018 Advanced P2 · Reflect a centre to find an arc midpoint"
@layer axis [visible=false]
@layer centre [visible=false]
@layer reflected [visible=false]
@layer projection [visible=false]
@layer branch [visible=false]
@layer answer [visible=false]
@layer given [visible=true]
@view read [layers=main,-axis,-centre,-reflected,-projection,-branch,-answer,given] [ask="D is on AC and DX should equal DO. If X were the reflection of O in AC, what would we have to check?"] [note="Write U for that reflection. We must verify that U lies on the circle through A,D,H, is equidistant from A and H and is on the same side of AH as D. Reflecting the orthocentre at the same time will simplify all three tests."]
@view reflect [layers=main,axis,-centre,-reflected,-projection,-branch,-answer,-given] [ask="Let U and J be the reflections of O and H in AC. Why is J on the circumcircle of ABC?"] [note="Because AH ⟂ BC and CH ⟂ AB, we have ∠AHC = 180°−∠ABC. Reflection preserves that angle and puts J opposite B across AC. Thus A,B,C,J are cyclic."]
@view central [layers=main,axis,centre,-reflected,-projection,-branch,-answer,-given] [ask="Since ∠A = 45°, what is ∠ACJ? Hence which central angle at O is right?"] [note="CH is perpendicular to AB. It follows that ∠ACH = 90°−45° = 45°, and reflection gives ∠ACJ = 45°. The chord AJ therefore subtends a right angle at O. Also OA = OJ."]
@view return [layers=main,axis,centre,reflected,-projection,-branch,-answer,-given] [ask="Reflect the right isosceles triangle AOJ back. What does that tell us about U and the circle on AH?"] [note="We obtain AU = HU and ∠AUH = 90°. Since ∠ADH = 90° too, U and D belong to the circle with diameter AH. Equal chords make U one of its two arc midpoints."]
@view side [layers=main,axis,-centre,reflected,projection,-branch,-answer,-given] [ask="Which of the two arc midpoints is U? How do acuteness and the projection of O onto AC select the correct side?"] [note="O and H are inside ABC. The projection of O onto AC is its midpoint, on the same side of AH as D. From that midpoint the perpendicular towards U goes away from the line AH, which rises into the half-plane of H. Hence U is on the D side and U=X."]
@view finish [layers=main,-axis,-centre,-reflected,-projection,branch,answer,given] [ask="X is the reflection of O in AC. What stronger distance statement now holds for every point on AC?"] [note="Every point of the mirror is equidistant from a point and its reflection. Taking D gives DX=DO. The 45° assumption was used to turn the angle at C into a right central angle."]
# An arc through the foot of an altitude
# Use 1/√2 < k < √2. The endpoints give right triangles.

A = (-1.8, 7)
B = (-4, 0)
k = param(1 / sqrt(2), sqrt(2), 1.08)
C = homothety(rotate(B, A, 45), A, k)
abc = polygon(A, B, C)
O = circumcenter(A, B, C)
w = circumcircle(A, B, C) [color=gray, dash=dashed]
H = orthocenter(A, B, C)
D = foot(B, A, C)
s = segment(B, D) [color=gray]
u = circumcircle(A, D, H) [color=blue]
X = arc_midpoint(A, D, H) [layers=given]
s_1 = segment(D, X) [color=purple, layers=answer]
s_2 = segment(D, O) [color=purple, layers=answer]
r = mark_right(B, D, C)
a = angle(B, A, C) [show, digits=0, label_dist=37]

J = reflect(H, line(A, C)) [color=orange, layers=axis]
U = reflect(O, line(A, C)) [color=purple, layers=axis]
ou = segment(O, U) [color=purple, layers=axis]
hj = segment(H, J) [color=orange, layers=axis]
ac = segment(A, C) [color=gray, layers=axis]

oa = segment(O, A) [color=blue, layers=centre]
oj = segment(O, J) [color=blue, layers=centre]
cj = segment(C, J) [color=orange, layers=centre]
rj = mark_right(A, O, J) [color=blue, layers=centre]

ua = segment(U, A) [color=purple, layers=reflected]
uh = segment(U, H) [color=purple, layers=reflected]
ru = mark_right(A, U, H) [color=purple, layers=reflected]
ah = segment(A, H) [color=teal, layers=reflected]

M = midpoint(A, C) [layers=projection]
om = segment(O, M) [color=purple, layers=projection]
mu = segment(M, U) [color=purple, layers=projection]

ox = segment(O, X) [color=purple, layers=branch]

claim on(J, w)
claim on(U, u)
claim AU = HU
claim DX = DO

assume acute(A, B, C)
