@version 2
@writeup "## ISL 2011 G7\n\nLet $ABCDEF$ be a convex hexagon all of whose sides are tangent to a circle $\\omega$ with center $O$. Suppose that the circumcircle of triangle $ACE$ is concentric with $\\omega$. Let $J$ be the foot of the perpendicular from $B$ to $CD$. Suppose that the perpendicular from $B$ to $DF$ intersects the line $EO$ at a point $K$. Let $L$ be the foot of the perpendicular from $K$ to $DE$.\n\nProve that $DJ=DL$.\n"
@title "ISL 2011 G7 · Comparing signed projections with squared distances"
@layer radii [visible=false]
@layer diagonals [visible=false]
@layer perpendicular [visible=false]
@layer mirror [visible=false]
@layer result [visible=false]
@view equal [layers=main,-radii,-diagonals,-perpendicular,-mirror,-result] [ask="OA = OC = OE. How do equal tangent lengths from these vertices affect the six sides and the angles at A, C and E?"] [note="The tangent lengths at A, C, E are all √(OA² − r²) for inradius r. Adding the equal tangent pieces at B gives AB = BC, and likewise CD = DE and EF = FA. The right triangles formed by a radius and a tangent also give ∠A = ∠C = ∠E."]
@view project [layers=main,radii,-diagonals,-perpendicular,-mirror,-result] [ask="Write b = AB = BC, d = CD = DE, f = FA = FE and α = ∠C = ∠A. What is the signed projection of CB onto CD?"] [note="On the ray from C toward D, J has coordinate b cos α. Thus DJ = |d − b cos α|, even when J is beyond C. We want the coordinate of L from E toward D to equal b cos α."]
@view compare [layers=main,-radii,diagonals,-perpendicular,-mirror,-result] [ask="DJ = |d − b cos α|. By the cosine rule BD² = b² + d² − 2bd cos α. What happens if we subtract the formula for BF²?"] [note="Since ∠A = α, BF² = b² + f² − 2bf cos α. Thus BD² − BF² = (d − f)(d + f − 2b cos α). This difference will let us use the perpendicular through B."]
@view slide [layers=main,-radii,diagonals,perpendicular,-mirror,-result] [ask="We have BD² − BF² = (d − f)(d + f − 2b cos α). Why does replacing B with K preserve the difference?"] [note="B and K have the same projection on DF, since BK ⟂ DF. In the Pythagorean expansions the squared height cancels, hence KD² − KF² = BD² − BF²."]
@view bisect [layers=main,-radii,-diagonals,-perpendicular,mirror,-result] [ask="Now KD² − KF² = BD² − BF². Project EK onto ED to get signed length x. Why is it the same on EF? Find KD² − KF²."] [note="EO bisects ∠DEF and contains K, so the two signed projections agree by symmetry. Expanding gives KD² = KE² + d² − 2dx and KF² = KE² + f² − 2fx. Their difference is (d − f)(d + f − 2x)."]
@view cancel [layers=main,-radii,-diagonals,perpendicular,mirror,-result] [ask="Both differences agree, so (d − f)(d + f − 2x) = (d − f)(d + f − 2b cos α). Why may we cancel d − f?"] [note="If d = f, then triangle DEF is isosceles and its bisector EO is perpendicular to DF. The perpendicular through B to DF could no longer meet EO in a unique point. Therefore d ≠ f and x = b cos α."]
@view check [layers=main,-radii,-diagonals,-perpendicular,-mirror,result] [ask="We get DL = |d − x| = |d − b cos α| = DJ. Why did we keep signed projections until the end?"] [note="The feet can lie on extensions. For obtuse α the projection b cos α is negative, so replacing it prematurely by its absolute value would give the wrong distance from D."]
# A circumscribed hexagon and concentric circles

O = (0, 0)
w = circle(O, 5) [color=gray, dash=dashed]
A = on(w, 140)
C = on(w, 280)
E = on(w, 8)
radiusPoint = on(segment(O, A), 22/25) [color=gray, label=""]
ω = circle(O, radiusPoint) [color=teal, label="ω"]
B = intersect(tangent_from(A, ω, orient(-)), tangent_from(C, ω, orient(+)))
D = intersect(tangent_from(C, ω, orient(-)), tangent_from(E, ω, orient(+)))
F = intersect(tangent_from(E, ω, orient(-)), tangent_from(A, ω, orient(+)))
q = polygon(A, B, C, D, E, F)
J = foot(B, C, D)
K = intersect(perp(B, line(D, F)), line(E, O))
L = foot(K, D, E)
s_1 = segment(D, F) [color=gray, dash=dashed]
s_2 = segment(E, K) [color=gray, dash=dashed]
s_3 = segment(C, J) [color=gray, dash=dashed]
s_4 = segment(E, L) [color=gray, dash=dashed]
s_5 = segment(B, J) [color=blue]
s_6 = segment(B, K) [color=blue]
s_7 = segment(K, L) [color=blue]

oa = segment(O, A) [color=orange, layers=radii]
oc = segment(O, C) [color=orange, layers=radii]
oe = segment(O, E) [color=orange, layers=radii]
ba = mark_segment(B, A) [layers=radii]
bc = mark_segment(B, C) [layers=radii]
cd = mark_segment(C, D, 2) [layers=radii]
de = mark_segment(D, E, 2) [layers=radii]
ef = mark_segment(E, F, 3) [layers=radii]
fa = mark_segment(F, A, 3) [layers=radii]

bd = segment(B, D) [color=orange, layers=diagonals]
bf = segment(B, F) [color=orange, layers=diagonals]
kd = segment(K, D) [color=purple, layers=diagonals]
kf = segment(K, F) [color=purple, layers=diagonals]

H = foot(B, D, F) [layers=perpendicular]
hb = segment(H, B) [color=teal, layers=perpendicular]
rk = mark_right(B, H, D) [layers=perpendicular]

N = foot(K, E, F) [layers=mirror]
kn = segment(K, N) [color=purple, layers=mirror]
en = segment(E, N) [color=orange, layers=mirror]
el = segment(E, L) [color=orange, layers=mirror]
eo = line(E, O) [color=gray, dash=dashed, layers=mirror]

dj = segment(D, J) [color=orange, layers=result]
dl = segment(D, L) [color=orange, layers=result]
mj = mark_segment(D, J) [layers=result]
ml = mark_segment(D, L) [layers=result]
