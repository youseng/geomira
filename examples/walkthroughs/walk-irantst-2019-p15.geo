@version 2
@writeup "## Iran TST 2019 P15\n\nLet $M,N$ and $P$ be the midpoints of the sides $BC,AC$ and $AB$ in triangle $ABC$, respectively. Suppose that the point $K$ lies on the segment $NP$ such that $AK$ be angle bisector of $\\angle BKC$. The lines $BK$ and $MN$ meet at a point $E$ and the lines $CK$ and $MP$ meet at a point $F$. Let $H$ be the foot of the altitude from $A$ to $BC$ and circumcircle of the triangle $AKH$ intersects the circumcircle of the triangle $EFH$ for the second time at $L$. Prove that lines $EF,MK$ and $HL$ are concurrent.\n"
@title "Iran TST 2019 P15 · Project a midpoint onto the radical axis test"
@layer base [visible=false]
@layer mirror [visible=false]
@layer origin [visible=false]
@layer center [visible=false]
@layer small [visible=false]
@layer projection [visible=false]
@layer result [visible=false]
@view start [layers=main,-base,-mirror,-origin,-center,-small,-projection,-result] [ask="Let G = AK ∩ BC and W = EF ∩ NP. What makes G the reflection of A in K? Why might W be a circle center?"] [note="NP is halfway between A and the base, so K bisects AG. It is also on the perpendicular bisector NP of AH. Thus any W on this line with WK = WA is the center of (AKH). We will identify that point using the angle bisector."]
@view scale [layers=main,base,-mirror,-origin,-center,-small,-projection,-result] [ask="Use K as origin, BC at height −1, B = (−p,−1), C = (q,−1), G = (g,−1). How are E and F related to B and C?"] [note="The horizontal offsets p,q may be signed, with p+g and q−g positive. We have A = −G. Put E = zB. Since ME is parallel to AB and M = ((q−p)/2,−1), comparing components gives −2pz−q+p = (p−g)(1−z), so z = −(q−g)/(p+g). Likewise F = −(p+g)C/(q−g). By the angle bisector theorem, (q−g)/(p+g) = KC/KB."]
@view mirror [layers=main,base,mirror,-origin,-center,-small,-projection,-result] [ask="Thus KE = KC and KF = KB on the opposite rays. Which reflection maps C to E and B to F?"] [note="Reflection across KG swaps the rays KB,KC. Follow it by a half-turn at K, giving reflection in the perpendicular to KG through K. It maps C to E, B to F, and G to A. Thus EF is the reflected base. For a horizontal point W = (w,0), the reflected height is 2wg/(1+g²)."]
@view center [layers=main,-base,-mirror,origin,center,-small,-projection,-result] [ask="Set the reflected height equal to −1. What is w? How does the same reflection prove that WK is tangent to (KEF)?"] [note="We get w = −(1+g²)/(2g). Here g ≠ 0, or A,K,H would be collinear. This gives WK² = w² = (w+g)²+1 = WA² = WH². Also ∠KFE = −∠KBC modulo 180° by reflection, which is the directed angle from BC to BK. Since WK ∥ BC, the tangent-chord theorem gives the tangency."]
@view power [layers=main,-base,-mirror,origin,center,small,-projection,-result] [ask="Use signed distances e,f,t from W on EF to E,F,T, where T = MK ∩ EF. Why is ef = WK²? What relation remains?"] [note="Power at W in (KEF) gives ef = WK². For T to lie on HL, the radical axis of the original circles, we need t²−WK² = (t−e)(t−f). This is equivalent to t(e+f) = 2ef. The midpoint M will supply the missing relation."]
@view project [layers=main,base,-mirror,origin,-center,-small,projection,-result] [ask="Project EF from K onto BC. What is the horizontal coordinate of the projection of W+r(u,v), with (u,v) a unit direction of EF?"] [note="The line from K through (w+ru,rv) meets height −1 at horizontal coordinate −(w/r+u)/v. It depends affinely on 1/r. Since E,F project to B,C and M is their midpoint, 1/t = (1/e+1/f)/2. The reciprocal is nonzero because ef > 0. Thus T exists and t(e+f) = 2ef."]
@view finish [layers=main,-base,-mirror,origin,-center,-small,projection,result] [ask="Which two powers are now equal? What made the reciprocal coordinate natural?"] [note="We have t²−WK² = (t−e)(t−f). Therefore T is on HL as well as EF and MK. The line through K parallel to the base met EF at W, so projection turned the ordinary midpoint average into an average of reciprocals from W."]
# An angle bisector on a midsegment
# Source: https://www.scribd.com/document/776868664/Iran-IMO-Booklet-2000-24

# Test 3, day 1, problem 3.

# 2019 Team Selection Test, p. 16.

B = (-4, 0)
C = (4, 0)
K = (-2, 1.75) [label_angle=20, label_dist=17]
G = intersect(bisector(B, K, C), segment(B, C)) [color=orange, layers=base]
A = reflect(G, K)
abc = polygon(A, B, C)
M = midpoint(B, C) [label_angle=270, label_dist=19]
N = midpoint(A, C) [label_angle=20, label_dist=12]
P = midpoint(A, B) [label_angle=200, label_dist=12]
np = segment(N, P) [color=gray]
ak = segment(A, K) [color=teal]
E = intersect(line(B, K), line(M, N))
F = intersect(line(C, K), line(M, P))
be = segment(B, E) [color=gray]
cf = segment(C, F) [color=gray]
me = segment(M, E) [color=gray]
mf = segment(M, F) [color=gray]
H = foot(A, line(B, C)) [label_angle=315, label_dist=13]
ah = segment(A, H)
u = circumcircle(A, K, H) [color=blue]
v = circumcircle(E, F, H) [color=teal]
L = intersect(u, v, other(H)) [label_angle=20, label_dist=12, layers=result]
ef = line(E, F) [color=purple]
mk = line(M, K) [color=purple]
hl = line(H, L) [color=purple, layers=result]
T = intersect(ef, mk) [color=orange, label_angle=85, label_dist=8, layers=projection]

kg = segment(K, G) [color=orange, layers=base]
bg = segment(B, G) [color=blue, layers=base]
cg = segment(C, G) [color=teal, layers=base]

axis = perpendicular(K, line(A, K)) [color=orange, dash=dashed, layers=mirror]
ce = segment(C, E) [color=teal, layers=mirror]
bf = segment(B, F) [color=blue, layers=mirror]

W = intersect(ef, line(N, P)) [color=orange, layers=origin]

wa = segment(W, A) [color=orange, layers=center]
wh = segment(W, H) [color=orange, layers=center]
wk = segment(W, K) [color=orange, layers=center]

z = circumcircle(K, E, F) [color=purple, dash=dashed, layers=small]

ke = segment(K, E) [color=teal, layers=projection]
kf = segment(K, F) [color=blue, layers=projection]
kw = line(N, P) [color=orange, dash=dashed, layers=projection]
