@version 2
@writeup "## RMM 2023 P4\n\nGiven an acute triangle $ABC$, let $H$ and $O$ be its orthocentre and circumcentre, respectively. Let $K$ be the midpoint of the line segment $AH$. Also let $\\ell$ be a line through $O$, and let $P$ and $Q$ be the orthogonal projections of $B$ and $C$ onto $\\ell$, respectively. Prove that $KP+KQ \\geq BC$.\n"
@title "RMM 2023 P4 · Turn two projected lengths into a broken path"
@layer circle [visible=false]
@layer mid [visible=false]
@layer radii [visible=false]
@layer images [visible=false]
@layer stretch [visible=false]
@layer path [visible=false]
@layer target [visible=true]
@view read [layers=main,-circle,-mid,-radii,-images,-stretch,-path,target] [ask="If M is the midpoint of BC, can you identify MK using the orthocentre relation for AH?"] [note="Write O as the vector origin and R=OA. Then H=A+B+C because B+C is perpendicular to BC and cyclically. Hence K=(A+H)/2=A+M and MK=R. It is natural to draw the circle with centre M through K."]
@view circle [layers=main,circle,mid,-radii,-images,-stretch,-path,-target] [ask="The radius MK is R. Drop MN perpendicular to ℓ. For t=PQ/BC, why do NP=t·MB and MN=t·MO hold?"] [note="Projection carries M to the midpoint N of PQ. The shortening factor t is the absolute cosine between BC and ℓ. Since MO is perpendicular to BC, projection of MO onto a normal to ℓ has the same factor. Its length is MN."]
@view distance [layers=main,circle,mid,radii,-images,-stretch,-path,-target] [ask="Then MP²=MN²+NP²=t²(MO²+MB²). How can we make MP=tR and MQ=tR into full radii?"] [note="MO²+MB²=OB²=R². For t>0 dilate P and Q about M by 1/t to points U,V on the circle. Then UV=PQ/t=BC. If t=0, P=Q=M, so the desired sum is 2R≥BC without any dilation."]
@view dilate [layers=main,circle,-mid,-radii,images,stretch,-path,-target] [ask="U,V are on the circle and UV=BC. We shrank U to P by t. Shrink K to W the same way. Why is KP=UW?"] [note="In the isosceles triangle MKU, reflection swapping K and U also swaps W and P. Equivalently, with M as origin, |K−tU|²=R²(1+t²)−2t K·U=|U−tK|². This works even if K=U."]
@view path [layers=main,circle,-mid,-radii,images,stretch,path,-target] [ask="Swap K and V in the same way to get KQ=VW. Which familiar inequality now compares the sum with BC?"] [note="The broken path from U to W to V has length UW+WV=KP+KQ. By the triangle inequality this is at least UV=BC."]
@view finish [layers=main,circle,-mid,-radii,images,-stretch,path,-target] [ask="KP+KQ ≥ BC follows. In the case t>0 what exact condition on W gives equality?"] [note="Equality holds precisely when W belongs to the closed segment UV. The shared dilation factor from both orthogonal projections is what allowed us to use one W for the two lengths."]
# The two projections onto a line through the circumcentre

A = (-4, 6)
B = (-5, 0)
C = (5, 0)
abc = polygon(A, B, C)
H = orthocenter(A, B, C)
O = circumcenter(A, B, C)
K = midpoint(A, H)
s = segment(A, H)
L = (4, 7) [label="", width=2]
ell = line(O, L) [color=gray, label="ℓ", label_angle=255, label_dist=17]
P = foot(B, ell)
Q = foot(C, ell)
u = segment(B, P) [color=teal, dash=dashed]
v = segment(C, Q) [color=teal, dash=dashed]
b = segment(K, P) [color=blue, layers=target]
c = segment(K, Q) [color=blue, layers=target]
# If PQ vanishes the conclusion follows before dilating, as explained in the notes.

M = midpoint(B, C) [color=orange, layers=circle]
omega = circle(M, K) [color=orange, layers=circle]
mk = segment(M, K) [color=orange, layers=circle]
oa = segment(O, A) [color=gray, dash=dashed, layers=circle]
claim dist(M, K) = dist(O, A)

N = foot(M, ell) [color=purple, layers=mid]
mn = segment(M, N) [color=purple, layers=mid]
om = segment(O, M) [color=purple, layers=mid]
mb = segment(M, B) [color=blue, layers=mid]
np = segment(N, P) [color=blue, layers=mid]
claim dist(N, P) = dist(N, Q)

mp = segment(M, P) [color=blue, layers=radii]
mq = segment(M, Q) [color=teal, layers=radii]
claim dist(M, P) = dist(M, Q)

t = dist(P, Q) / dist(B, C) [layers=images]
U = homothety(P, M, 1/t) [color=teal, layers=images]
V = homothety(Q, M, 1/t) [color=teal, layers=images]
W = homothety(K, M, t) [color=purple, layers=images]
uv = segment(U, V) [color=teal, layers=images]
claim on(U, omega)
claim on(V, omega)
claim dist(U, V) = dist(B, C)

mu = segment(M, U) [color=blue, layers=stretch]
mv = segment(M, V) [color=teal, layers=stretch]
pk = segment(P, K) [color=blue, layers=stretch]
qk = segment(Q, K) [color=blue, layers=stretch]

uw = segment(U, W) [color=purple, layers=path]
vw = segment(V, W) [color=purple, layers=path]
claim dist(U, W) = dist(K, P)
claim dist(V, W) = dist(K, Q)
