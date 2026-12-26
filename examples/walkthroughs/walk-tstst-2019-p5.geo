@version 2
@writeup "## USA TSTST 2019 P5\n\nLet $ABC$ be an acute triangle with orthocenter $H$ and circumcircle $\\Gamma$. A line through $H$ intersects segments $AB$ and $AC$ at $E$ and $F$, respectively. Let $K$ be the circumcenter of $\\triangle AEF$, and suppose line $AK$ intersects $\\Gamma$ again at a point $D$. Prove that line $HK$ and the line through $D$ perpendicular to $\\overline{BC}$ meet on $\\Gamma$.\n"
@title "USA TSTST 2019 P5 · Bring a Miquel point onto the radical axis"
@layer given [visible=true]
@layer axis [visible=false]
@layer first [visible=false]
@layer second [visible=false]
@layer joins [visible=false]
@layer vertical [visible=false]
@layer centre [visible=false]
@view read [layers=main,given,-axis,-first,-second,-joins,-vertical,-centre] [ask="Line HK is our target. Which two circles through H might have equal powers at K because KE=KF?"] [note="Try (BEH) and (CFH). We want KE and KF to be tangents, so the two powers become KE² and KF². The original angle at A controls the tangent angles."]
@view tangent [layers=main,given,-axis,first,-second,-joins,-vertical,-centre] [ask="Why is KE tangent to (BEH)? Try comparing ∠HEK with ∠HBE."] [note="Modulo 180°, ∠HEK=90°−∠EAF from the tangent–chord theorem on (AEF) and its radius KE. But BH⊥AC gives ∠HBE=90°−∠BAC, the same angle. Hence KE is tangent at E."]
@view radical [layers=main,-given,axis,first,second,-joins,-vertical,centre] [ask="Likewise KF is tangent at F. Let M be the other intersection of the two circles. Why do H,K,M line up?"] [note="The powers of K are KE² and KF², equal since K is the circumcentre of AEF. Thus K lies on the common radical axis HM."]
@view miquel [layers=main,-given,-axis,first,second,joins,-vertical,centre] [ask="We have M on HK. What does ∠BMC become when split along MH?"] [note="∠BMC=∠BMH+∠HMC=∠BEH+∠HFC=∠BAC since E,H,F are collinear. This proves M lies on Γ, as predicted by the triangle version of Miquel’s theorem."]
@view other [layers=main,given,-axis,-first,-second,joins,vertical,centre] [ask="Choose X on Γ with DX perpendicular to BC. Which angle at M equals 90°−∠DAC?"] [note="∠XMB=∠XDB=90°−∠DBC=90°−∠DAC. Here X is the reflection of D in the diameter parallel to BC, allowing a limiting tangent when X=D."]
@view align [layers=main,-given,axis,first,-second,joins,vertical,centre] [ask="We have ∠XMB=90°−∠KAF. Why is this ∠HMB, placing X on the desired line HK?"] [note="Since KA is a radius of (AEF), 90°−∠KAF=∠FEA=∠HEB=∠HMB. Hence X lies on MH, which is HK. Thus X belongs to both requested lines and Γ. Isolated auxiliary coincidences, including E=B or F=C, follow by continuity of X on HK."]
# An orthocenter transversal and a second circumcenter
# Source: https://web.evanchen.cc/exams/TSTST-2019.pdf

A = (-1, 6.75)
B = (-4, 0)
C = (4, 0)
abc = polygon(A, B, C)
H = orthocenter(A, B, C)
Γ = circumcircle(A, B, C) [color=gray, label="Γ", label_angle=255, label_dist=9]
θ = param(-22, 25, -12)
l = rotate(parallel(H, line(B, C)), H, θ) [hidden]
E = intersect(l, segment(A, B))
F = intersect(l, segment(A, C))
ef = segment(E, F)
w = circumcircle(A, E, F) [color=blue, layers=given]
K = center(w)
D = intersect(Γ, line(A, K), other(A))
ad = segment(A, D) [color=teal]
hk = line(H, K) [color=purple, layers=axis]
m = perp(D, line(B, C)) [color=purple, layers=vertical]
M = intersect(circumcircle(B, E, H), circumcircle(C, F, H), other(H)) [color=orange, label_angle=285, label_dist=9, layers=centre]

u = circumcircle(B, E, H) [color=teal, layers=first]
ke = segment(K, E) [color=teal, layers=first]

v = circumcircle(C, F, H) [color=blue, layers=second]
kf = segment(K, F) [color=blue, layers=second]
claim KE = KF

mb = segment(M, B) [color=orange, layers=joins]
mc = segment(M, C) [color=orange, layers=joins]
mh = segment(M, H) [color=purple, layers=joins]
claim on(M, Γ)
claim on(M, hk)

X = reflect(D, parallel(center(Γ), line(B, C))) [color=purple, layers=vertical]
xm = segment(X, M) [color=purple, layers=vertical]
db = segment(D, B) [color=orange, layers=vertical]
claim on(X, hk)
claim on(X, Γ)
