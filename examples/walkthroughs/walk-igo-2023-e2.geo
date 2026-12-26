@version 2
@writeup "## IGO 2023 Elementary P2\n\nIn an isosceles triangle $ABC$ with $AB = AC$ and $\\angle A = 30^\\circ$, points $L$ and $M$ lie on the sides $AB$ and $AC$, respectively such that $AL = CM$. Point $K$ lies on $AB$ such that $\\angle AMK = 45^\\circ$. If $\\angle LMC = 75^\\circ$, prove that $KM +ML = BC$.\n"
@title "IGO 2023 Elementary P2 · Straightening a sum of two lengths"
@layer triangles [visible=false]
@layer parallel [visible=false]
@layer pair [visible=false]
@layer copy [visible=false]
@layer quad [visible=false]
@view start [layers=main,-triangles,-parallel,-pair,-copy,-quad] [ask="To turn KM + ML into one segment, where would you like to copy ML? First find ∠ALM and ∠AKM."] [note="Since A,M,C are in order, ∠AML = 180° − 75° = 105°. With ∠A = 30° we get ∠ALM = 45°. In AMK we have ∠AMK = 45°, so ∠AKM = 105°. Ray MK is inside ∠AML, placing K between A and L. Try to extend KM past M by exactly ML."]
@view choose [layers=main,triangles,-parallel,-pair,-copy,-quad] [ask="∠MKL = 75° equals the base angles of ABC. Draw LS parallel to BC to meet KM at S. Where is S relative to M?"] [note="The ray from L parallel to BC toward C makes 75° with LK. Since ∠KLM = 45°, the ray LM lies between LK and LS. The two 75° base angles make a triangle KLS, and LM cuts KS between K and S. Thus K,M,S occur in order."]
@view extend [layers=main,-triangles,parallel,-pair,-copy,-quad] [ask="In triangle KLS both base angles are 75°. Which equal lengths follow first in KLS and then in MLS?"] [note="The equal base angles give KS = LS. At S the angle is 30°. At L, ∠MLS = 75° − 45° = 30°. Thus MS = ML, and the sum KM + ML is precisely KS. We only need LS = BC."]
@view compare [layers=main,-triangles,parallel,pair,-copy,-quad] [ask="MS = ML and MC = AL. Which angle at M would make CMS and ALM congruent?"] [note="The opposite rays give ∠CMS = ∠AMK = 45°, equal to ∠ALM. The two pairs of equal sides now give congruence by SAS, with C corresponding to A, M to L and S to M."]
@view parallel [layers=main,-triangles,parallel,-pair,copy,-quad] [ask="Congruence gives ∠MCS = ∠LAM = 30°. How can you tell that CS is parallel to BL?"] [note="The line KS crosses AC at M, so S and K lie on opposite sides of AC. Thus ∠MCS and ∠LAM are alternate angles, giving CS ∥ AB. We already arranged LS ∥ BC. Hence BCSL is a parallelogram."]
@view finish [layers=main,-triangles,parallel,-pair,-copy,quad] [ask="LS = BC. Recover KM + ML from the orange segment. Why would equal legs SC = BL alone have been insufficient?"] [note="KM + ML = KM + MS = KS = LS = BC. With just LS parallel to BC, equal legs could also belong to an isosceles trapezoid. The angle at C establishes the second parallel and rules out this ambiguity."]
# Three angles in an isosceles triangle

A = (0, 4)
B = (-2, -3.5)
C = rotate(B, A, 30)
abc = polygon(A, B, C)
t = sin(45) / (sin(45) + sin(105))
M = divide(A, C, t)
L = intersect(segment(A, B), circle(A, dist(C, M)), near(B))
K = intersect(segment(A, B), rotate(ray(M, A), M, 45))
km = segment(K, M) [color=blue]
ml = segment(M, L) [color=teal]
a = mark_angle(B, A, C)
k = mark_angle(A, M, K) [color=blue]
l = mark_angle(L, M, C) [color=teal]
s_1 = mark_segment(A, L)
s_2 = mark_segment(C, M)

ak = segment(A, K) [color=orange, width=2, layers=triangles]
am = segment(A, M) [color=orange, width=2, layers=triangles]
alm = mark_angle(A, L, M) [color=purple, layers=triangles]

S = intersect(line(K, M), parallel(L, line(B, C))) [color=purple, layers=parallel]
ls = segment(L, S) [color=purple, width=2, layers=parallel]
ms = segment(M, S) [color=orange, width=2, layers=parallel]

kls = mark_angle(K, L, S) [color=purple, layers=pair]
mkl = mark_angle(M, K, L) [color=purple, layers=pair]

sc = segment(S, C) [color=purple, width=2, layers=copy]
first = polygon(A, L, M) [color=teal, layers=copy]
second = polygon(C, M, S) [color=orange, layers=copy]

result = polygon(B, C, S, L) [color=purple, layers=quad]
total = segment(K, S) [color=orange, width=3, layers=quad]
