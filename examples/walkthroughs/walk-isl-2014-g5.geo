@version 2
@writeup "## ISL 2014 G5\n\nLet $ABCD$ be a convex quadrilateral with $\\angle B=\\angle D=90^\\circ$. Point $H$ is the foot of the perpendicular from $A$ to $BD$. The points $S$ and $T$ are chosen on the sides $AB$ and $AD$, respectively, in such a way that $H$ lies inside triangle $SCT$ and $\\angle SHC-\\angle BSC=90^\\circ$, $\\angle THC-\\angle DTC=90^\\circ$.\n\nProve that the circumcircle of triangle $SHT$ is tangent to the line $BD$.\n"
@title "ISL 2014 G5 · Turn each angle difference into a centre"
@layer right [visible=false]
@layer pair [visible=false]
@layer axis [visible=false]
@layer circles [visible=false]
@layer final [visible=false]
@view read [layers=main,-right,-pair,-axis,-circles,-final] [ask="A tangent at H would put the unknown centre on AH. Can we force each perpendicular bisector of HS and HT through one point of AH?"] [note="Seek the centre J of circle SHT on AH. Its two defining perpendicular bisectors will be easier to understand if we can put the centres of SHC and THC on familiar lines. Start with the condition at S."]
@view complete [layers=main,right,-pair,-axis,-circles,-final] [ask="Draw CQ ⟂ SC to meet AB at Q. What is ∠SQC in terms of ∠BSC? Add the given 90° and find a circle."] [note="B is the foot of C on AB. In right triangle SCQ it lies between S and Q. Thus ∠SQC = 90° − ∠BSC = 180° − ∠SHC. H is on the T side of SC since H is inside SCT. Q lies beyond B, on the other side. Thus S,H,C,Q lie on the circle of diameter SQ. Its centre K lies on AB, beyond S."]
@view centres [layers=main,-right,pair,-axis,-circles,-final] [ask="Similarly let L on AD be the centre of THC. Why do the perpendicular bisectors of HS and HT bisect ∠AKH and ∠ALH?"] [note="KS = KH, so the perpendicular bisector of SH passes through K and bisects the angle between KS and KH. The ray KS is KA. Repeat with LT = LH. The angle-bisector theorem reduces the target to AK/KH = AL/LH."]
@view midpoint [layers=main,-right,pair,axis,-circles,-final] [ask="Both K and L are equidistant from H and C. Let M be the midpoint of HC. Which other two points are equally far from M?"] [note="K,M,L lie on the perpendicular bisector of HC. For O the midpoint of AC, OM ∥ AH, hence OM ⟂ BD. The two given right angles give OB = OD because O is the circumcentre of ABCD. Thus MB = MD."]
@view chords [layers=main,-right,pair,axis,circles,-final] [ask="Spot two right angles subtending KC, and two subtending LC. Use the extended sine rule to read the sines at K and L in AKL."] [note="B and M lie on the circle of diameter KC since AB ⟂ BC and KL ⟂ HC. For K ≠ B the sine rule in KBM gives sin ∠AKL = BM/KC, allowing supplementary angles. If K = B, right triangle KMC gives the same formula since KA ⟂ KC and KM lies along KL. Similarly sin ∠ALK = DM/LC, using triangle LMC if L = D. M is interior to ABCD because H is inside SCT, so M lies on neither AB nor AD."]
@view ratios [layers=main,-right,pair,axis,-circles,-final] [ask="Now AK/AL = sin ∠ALK / sin ∠AKL. What cancels? Why do the two angle bisectors hit AH at the same point?"] [note="Since DM = BM, the ratio equals KC/LC = KH/LH. Thus AK/KH = AL/LH. Both inner bisectors divide AH in the same ratio, so they meet at J on AH."]
@view finish [layers=main,-right,pair,-axis,-circles,final] [ask="J is equidistant from S, H and T. Why does this prove tangency, and where did we use the two right angles of ABCD?"] [note="JH lies on AH, perpendicular to BD. Therefore BD is tangent at H. The two right angles both locate the common circumcentre O and create the two diameter circles."]
# Two angle differences in a right-angled quadrilateral

A = (-4, 0)
C = (4, 0)
w = diameter_circle(A, C) [hidden]
B = on(w, 52)
D = on(w, -78) [label_angle=247.5, label_dist=9]
q = polygon(A, B, C, D)
H = foot(A, B, D) [label_angle=202.5, label_dist=14]
b = dist(B, H)
d = dist(D, H)
p = dist(C, H)
v = b * d
k = 2 / (p * p + 2 * v + p * sqrt(p * p + 4 * v))
S = divide(A, B, k * d * d)
T = divide(A, D, k * b * b)
s_1 = segment(A, H) [color=gray]
s_2 = segment(B, D) [color=gray]
s_3 = segment(H, C) [color=gray]
s_4 = segment(S, H) [color=gray]
s_5 = segment(T, H) [color=gray]
z = polygon(S, C, T) [color=teal]
u = circumcircle(S, H, T) [color=blue, layers=final]
r_1 = mark_right(A, B, C)
r_2 = mark_right(A, D, C)
r_3 = mark_right(A, H, B)

Q = intersect(line(A, B), perp(C, line(S, C))) [layers=right]
cq = segment(C, Q) [color=orange, layers=right]
sq = segment(S, Q) [color=orange, layers=right]
first = diameter_circle(S, Q) [color=orange, dash=dashed, layers=right]

K = circumcenter(S, H, C) [label_dist=10, layers=pair]
L = circumcenter(T, H, C) [layers=pair]
kh = segment(K, H) [color=purple, layers=pair]
lh = segment(L, H) [color=purple, layers=pair]
ak = segment(A, K) [color=orange, layers=pair]
al = segment(A, L) [color=orange, layers=pair]

M = midpoint(H, C) [label_angle=157.5, label_dist=9, layers=axis]
O = midpoint(A, C) [label_angle=75, label_dist=11, layers=axis]
kl = line(K, L) [color=red, dash=dashed, layers=axis]
om = segment(O, M) [color=orange, layers=axis]
bm = segment(B, M) [color=purple, layers=axis]
dm = segment(D, M) [color=purple, layers=axis]

ck = diameter_circle(C, K) [color=purple, layers=circles]
cl = diameter_circle(C, L) [color=orange, layers=circles]
sk = segment(K, C) [color=purple, layers=circles]
sl = segment(L, C) [color=orange, layers=circles]

J = center(u) [layers=final]
jh = segment(J, H) [color=orange, layers=final]
kj = segment(K, J) [color=red, dash=dashed, layers=final]
lj = segment(L, J) [color=red, dash=dashed, layers=final]

claim collinear(A, K, B)
claim collinear(A, L, D)
claim BM = DM
claim collinear(A, J, H)
claim tangent(u, BD)
