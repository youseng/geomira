@version 2
@writeup "## CMO 2024 P5\n\nIn acute $\\triangle ABC$, $K$ is on the extension of segment $BC$. $P,Q$ are two points such that $KP\\parallel AB$, $BK=BP$ and $KQ\\parallel AC$, $CK=CQ$. The circumcircle of $\\triangle KPQ$ intersects $AK$ again at $T$. Prove that\n\n(1) $\\angle BTC+\\angle APB=\\angle CQA$.\n\n(2) $AP\\cdot BT\\cdot CQ=AQ\\cdot CT\\cdot BP$.\n"
@title "CMO 2024 P5 · Two reflections let one inversion solve both parts"
@layer lengths [visible=false]
@layer centre [visible=false]
@layer power [visible=false]
@layer doubles [visible=false]
@layer mirrors [visible=false]
@layer pairs [visible=false]
@view clue [layers=main,-lengths,-centre,-power,-doubles,-mirrors,-pairs] [ask="Take K beyond C on ray BC. Which segment has its perpendicular bisector through B? Where does the centre O of circle KPQ lie?"] [note="Since BK = BP, the perpendicular bisector of KP passes through B. As KP is parallel to AB, this puts O on the perpendicular to AB at B. Repeat the construction at C with KQ and AC."]
@view diameter [layers=main,-lengths,centre,-power,-doubles,-mirrors,-pairs] [ask="OB ⟂ AB and OC ⟂ AC. Which circle has just appeared, and how will it help us read a product from K?"] [note="A,B,C,O lie on the circle with diameter AO. Power from K on this new circle equals KB·KC. We would like to turn that into a product on line KA involving T."]
@view foot [layers=main,-lengths,centre,power,-doubles,-mirrors,-pairs] [ask="Drop OH perpendicular to AK. Why is H both on circle ABC and the midpoint of KT?"] [note="H lies on the circle of diameter AO. It also bisects chord KT of the original circle, whose centre is O. Power now gives KA·KH = KB·KC, even for H = A by tangency. Hence KA·KT = 2KB·KC."]
@view partners [layers=main,-lengths,-centre,-power,doubles,-mirrors,-pairs] [ask="Invert at K with squared radius 2KB·KC. A and T trade places. Where do B and C go?"] [note="Name U and V the points on ray KB with KU = 2KC and KV = 2KB. Then B maps to U and C maps to V. Look for the lengths AU and AV because inversion scales them to BT and CT."]
@view reflect [layers=main,-lengths,-centre,-power,doubles,mirrors,-pairs] [ask="Which reflections take Q to U and P to V? Think of an isosceles triangle with its base parallel to the mirror."] [note="C is the midpoint of KU and CK = CQ. Triangle KQU is right at Q, so QU is perpendicular to KQ and thus to AC. Both Q and U are the same distance from C. As C lies on AC, the mirror AC exchanges them. Similarly AB exchanges P and V. Therefore AU = AQ and AV = AP."]
@view lengths [layers=main,lengths,-centre,-power,doubles,-mirrors,pairs] [ask="Use just the shared angle at K and KA·KT = KB·KU = KC·KV. What scale factors give BT and CT?"] [note="Triangles KTB and KUA are similar, giving BT = KB·AU/KA. Likewise CT = KC·AV/KA. Replace AU, AV by AQ, AP and KB, KC by BP, CQ. Cross multiplication yields the second equality."]
@view angles [layers=main,lengths,-centre,-power,doubles,mirrors,pairs] [ask="The same triangles compare ∠KTB with ∠KUA and ∠KTC with ∠KVA. What do these become after reflection?"] [note="The first equals ∠CUA = ∠CQA because U,C,K are in that order. The second equals ∠BVA = ∠APB. Since C is between K and B, ray TC lies inside ∠KTB. Thus ∠KTB = ∠KTC + ∠BTC, proving the first equality."]
@view orientation [layers=main,-lengths,-centre,-power,doubles,-mirrors,pairs] [ask="Why insist on K beyond C? Which conclusion survives if we extend the side past B instead?"] [note="The length identity is symmetric under swapping B,C and P,Q. The inside ray changes when K lies beyond B. In that order the angle equality would be ∠BTC + ∠CQA = ∠APB. The stated equality uses the extension in the direction from B to C."]
# An exterior point and two parallels in an acute triangle
# Source: https://artofproblemsolving.com/community/c6h3207010p29308043
# 39th CMO, held in 2023. Proposed by Yijie He and Yijuan Yao.

A = (-1.95, 6.5)
B = (-4, 0) [label_angle=270]
C = (4, 0)
abc = polygon(A, B, C)
K = on(ray(C, reflect(B, C)), 11/20)
ck = segment(C, K) [dash=dashed]
P = reflect(K, perp(B, line(A, B))) [color=teal]
Q = reflect(K, perp(C, line(A, C))) [color=teal]
pk = segment(P, K) [color=teal]
qk = segment(Q, K) [color=teal]
bp = segment(B, P)
cq = segment(C, Q)
ω = circumcircle(K, P, Q) [color=blue]
T = intersect(ω, line(A, K), other(K)) [color=blue, label_angle=262]
ak = segment(A, K) [color=blue]
ap = segment(A, P) [color=purple, layers=lengths]
aq = segment(A, Q) [color=purple, layers=lengths]
bt = segment(B, T) [color=purple, layers=lengths]
ct = segment(C, T) [color=purple, layers=lengths]

O = center(ω) [color=orange, layers=centre]
new = circumcircle(A, B, C) [color=orange, dash=dashed, layers=centre]
ao = segment(A, O) [color=orange, layers=centre]
bo = segment(B, O) [color=teal, layers=centre]
co = segment(C, O) [color=teal, layers=centre]

H = foot(O, A, K) [color=orange, layers=power]
oh = segment(O, H) [color=orange, layers=power]
ht = segment(H, T) [color=teal, width=3, layers=power]
hk = segment(H, K) [color=purple, width=3, layers=power]

U = reflect(K, C) [color=orange, layers=doubles]
V = reflect(K, B) [color=purple, layers=doubles]
kv = segment(K, V) [color=purple, layers=doubles]
ku = segment(K, U) [color=orange, layers=doubles]

qu = segment(Q, U) [color=orange, dash=dashed, layers=mirrors]
pv = segment(P, V) [color=purple, dash=dashed, layers=mirrors]

au = segment(A, U) [color=orange, layers=pairs]
av = segment(A, V) [color=purple, layers=pairs]
tb2 = segment(T, B) [color=orange, layers=pairs]
tc2 = segment(T, C) [color=purple, layers=pairs]

claim on(O, new)
claim KH = HT
claim AU = AQ
claim AV = AP
claim ∠KTB = ∠CQA
claim ∠KTC = ∠APB
claim BT * KA = BP * AQ
claim CT * KA = CQ * AP
