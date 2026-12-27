@version 2
@writeup "## APMO 2018 P1\n\nLet $H$ be the orthocenter of the triangle $ABC$. Let $M$ and $N$ be the midpoints of the sides $AB$ and $AC$, respectively. Assume that $H$ lies inside the quadrilateral $BMNC$ and that the circumcircles of triangles $BMH$ and $CNH$ are tangent to each other. The line through $H$ parallel to $BC$ intersects the circumcircles of the triangles $BMH$ and $CNH$ in the points $K$ and $L$, respectively. Let $F$ be the intersection point of $MK$ and $NL$ and let $J$ be the incenter of triangle $MHN$. Prove that $FJ=FA$.\n"
@title "APMO 2018 P1 · Identify the centre before using tangency"
@layer outer [visible=false]
@layer half [visible=false]
@layer contact [visible=false]
@layer third [visible=false]
@layer bisect [visible=false]
@layer answer [visible=false]
@view two [layers=main,-outer,-half,-contact,-third,-bisect,-answer] [ask="The target is FA = FJ. Since F is defined by MK and NL, can you first relate its distances to A, M and N?"] [note="Seek the circumcentre of AMN. The triangle is the half-size image of ABC about A, so this centre lies on the lines through M and N parallel to BO and CO, where O is the circumcentre of ABC."]
@view radius [layers=main,outer,-half,-contact,-third,-bisect,-answer] [ask="How can you use HK parallel to BC to compare KM with BO? Start with (HK,KM) on circle BMH."] [note="In directed angles modulo 180°, (HK,KM) = (HB,BM) = (AC,AB) + 90° because BH is perpendicular to AC. The tangent at B to circle ABC makes angle (AC,AB) from BC, so BO gives the same turn as KM."]
@view image [layers=main,outer,half,-contact,-third,-bisect,-answer] [ask="Thus KM is parallel to BO. What follows by exchanging B and C, and where exactly is F?"] [note="Likewise NL is parallel to CO. Dilation about A by 1/2 takes B,C,O to M,N,F. Thus FA = FM = FN and (FM,FN) = 2(AB,AC) by the central angle theorem. We have yet to use the tangency."]
@view tangent [layers=main,-outer,-half,contact,-third,-bisect,-answer] [ask="Let t be the shared tangent at H. What is (HM,HN) after splitting the turn at t?"] [note="The tangent–chord theorem on the two circles gives (HM,t) = (BM,BH) and (t,HN) = (CH,CN). Since BH and CH are perpendicular to AC and AB respectively, the sum is 2(AB,AC) modulo 180°."]
@view new [layers=main,-outer,-half,-contact,third,-bisect,-answer] [ask="Now (HM,HN) = (FM,FN). On this new circle through M,H,N where is F on the two arcs MN?"] [note="F lies on the circle and FM = FN. As H lies inside ABC, the triangle is acute. Thus AMN is acute and its circumcentre F is on the A side of MN. H lies on the opposite side. F is the midpoint of the arc MN away from H."]
@view incentre [layers=main,-outer,-half,-contact,third,bisect,-answer] [ask="The ray HF bisects ∠MHN and passes through J. Which two base angles of MFJ are equal?"] [note="At M we have ∠FMJ = ∠FMN + ∠NMJ, half the sum of ∠MHN and ∠HMN. At J we have ∠MJF, the exterior angle of MHJ, equal to that very same half-sum. Thus FJ = FM."]
@view end [layers=main,-outer,half,-contact,-third,-bisect,answer] [ask="FJ = FM = FA. What remains true if we remove the tangency assumption but keep the other definitions?"] [note="The directions of MK and NL still identify F as the circumcentre of AMN. Tangency entered only to put F on the circle through M,H,N, connecting that first centre to J."]
# Two circles tangent at the orthocentre

B = (-4, 0)
C = (7, 0)
# Use −1 < t₀ < 1. The opening has BD/DC = 4/7 and AD² = 14 BD · DC / 3.
t_0 = param(-1,1,-0.295837610123946)
s = t_0/(1-t_0*t_0)
t_s = (5 + sqrt(17))/2 + s*s
v_0 = (3*t_s-5)*(sqrt(17)+s*s)/(t_s*(t_s-2))
q = 2 + s*s*v_0
r = (q + s*sqrt(v_0*(q+2)))/2
D = divide(B, C, r/(1+r)) [hidden]
h_0 = sqrt(t_s * dist(B, D) * dist(C, D))
A = intersect(perp(D, line(B, C)), circle(D, h_0), same_side(rotate(C, D, 90), line(B, C)))
abc = polygon(A, B, C)
H = orthocenter(A, B, C)
M = midpoint(A, B)
N = midpoint(A, C)
s_1 = segment(M, N)
u = circumcircle(B, M, H) [color=blue]
v = circumcircle(C, N, H) [color=teal]
g = parallel(H, line(B, C)) [color=gray]
K = intersect(g, u, other(H))
L = intersect(g, v, other(H))
h = line(M, K) [color=blue]
k = line(N, L) [color=teal]
F = intersect(h, k)
J = incenter(M, H, N)
s_2 = segment(M, H) [color=gray, dash=dashed]
s_3 = segment(N, H) [color=gray, dash=dashed]
s_4 = segment(F, J) [color=purple, layers=answer]
s_5 = segment(F, A) [color=purple, layers=answer]

O = circumcenter(A, B, C) [color=orange, layers=outer]
bo = segment(B, O) [color=orange, layers=outer]
co = segment(C, O) [color=orange, layers=outer]
bh = segment(B, H) [color=gray, layers=outer]
ch = segment(C, H) [color=gray, layers=outer]

small = circumcircle(A, M, N) [color=purple, dash=dashed, layers=half]
mf = segment(F, M) [color=purple, layers=half]
nf = segment(F, N) [color=purple, layers=half]

t = tangent(H, u) [color=orange, layers=contact]
hb = segment(H, B) [color=gray, layers=contact]
hc = segment(H, C) [color=gray, layers=contact]

third = circumcircle(M, H, N) [color=orange, layers=third]

hf = segment(H, F) [color=orange, layers=bisect]
jm = segment(J, M) [color=purple, layers=bisect]
fm = segment(F, M) [color=purple, layers=bisect]

claim parallel(KM, BO)
claim parallel(NL, CO)
claim FM = FA
claim FN = FA
claim on(F, third)
claim collinear(H, J, F)
claim FJ = FA
