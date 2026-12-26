@version 2
@writeup "## CMO 2019 P3\n\nAs shown in the figure, triangle $ABC$ is inscribed in circle $O$, and $AB<AC$. Point $D$ lies on the bisector of $\\angle BAC$ and point $E$ lies on side $BC$ such that $OE\\parallel AD$ and $DE\\perp BC$. Point $K$ lies on the extension of $EB$ beyond $B$ such that $EA=EK$. The circle through $A,K,D$ meets the extension of $BC$ beyond $C$ at $P$, and meets circle $O$ at $A$ and a second point $Q$. Prove that line $PQ$ is tangent to circle $O$.\n"
@title "CMO 2019 P3 · Predict the tangent before identifying its contact"
@layer finish [visible=true]
@layer radius [visible=true]
@layer arc [visible=true]
@layer mirror [visible=false]
@layer kite [visible=false]
@layer guess [visible=false]
@layer turn [visible=false]
@layer finalCue [visible=false]
@view aim [layers=main,finish,radius,arc,-mirror,-kite,-guess,-turn,-finalCue] [ask="The line PQ is hard to control. Which angle at K is forced to equal the angle between PQ and QA?"] [note="Use directed angles modulo 180° for cyclicity. ∠PQA = ∠PKA = ∠EKA. By the tangent–chord theorem we need ∠QMA = ∠EKA for another point M of the blue circle. Work backwards to predict OQ."]
@view arc [layers=main,-finish,-radius,arc,-mirror,-kite,-guess,-turn,-finalCue] [ask="Take M where AD meets the blue circle again. What does this tell you about DE?"] [note="Orient BC to the right and A above BC. M bisects the arc BC missing A, so OM points straight down. Since DM ∥ EO and DE ∥ MO, D is the translate of E by vector OM. In particular DE = OA."]
@view mirror [layers=main,-finish,-radius,arc,mirror,-kite,-guess,-turn,-finalCue] [ask="How are D and A related by reflection in the perpendicular bisector of EO?"] [note="That reflection preserves the line through D parallel to EO. It sends D to a point on this line at distance DE from O. It cannot send D to M, since that would send vector ED straight down to itself, forcing EO horizontal and hence AD horizontal. It sends D to A, so DO = EA = EK."]
@view halve [layers=main,-finish,-radius,-arc,-mirror,kite,-guess,-turn,-finalCue] [ask="Let α be the heading of EA, measured anticlockwise from BC. Why must the heading of KA be α/2?"] [note="The vector KA is the sum of the equal-length vectors KE and EA, with headings 0 and α between 0° and 180°. Thus twice ∠EKA is α. The desired contact should satisfy ∠QOA = α modulo 360°."]
@view predict [layers=main,finish,radius,arc,mirror,-kite,-guess,-turn,-finalCue] [ask="Let θ be the heading of DO. Use the mirror to express the heading of OA in terms of α and θ."] [note="Reflection reverses directed turns. The turn EA to OA equals the turn ED to OD, namely θ−90°. Therefore the predicted radius has heading θ−90°, at right angles to DO. Call that contact X for now. We still have to show X lies on the green circle."]
@view construct [layers=main,-finish,-radius,arc,-mirror,-kite,guess,-turn,-finalCue] [ask="Take the radius OX obtained by turning the direction DO clockwise by 90°. Why is X different from A?"] [note="With D one radius below E, O lies above D and 0° < θ < 180°. Thus X lies to the right of O. Since AB < AC, A lies to the left of O. Compare triangles DEK and XOD."]
@view spin [layers=main,-finish,-radius,-arc,-mirror,kite,guess,turn,-finalCue] [ask="Set D as origin and take radius 1. Write u for the unit vector with heading θ, identified with a complex number. How are K and X related?"] [note="Let t = DO = EK. Then E = i, K = −t+i, O = tu and X = (t−i)u = −uK. Thus (X−K)/(D−K) = 1+u. Its argument is θ/2, so ∠DKX = θ/2."]
@view identify [layers=main,-finish,-radius,arc,-mirror,-kite,guess,turn,-finalCue] [ask="Which arc gives exactly twice that angle? Why does this identify X with Q?"] [note="The turn from OM to OX is θ. Hence ∠DAX = ∠MAX = θ/2 modulo 180°. We have ∠DAX = ∠DKX, so X lies on (ADK). As X differs from A, it is Q."]
@view finish [layers=main,finish,radius,arc,-mirror,-kite,-guess,-turn,finalCue] [ask="Now run the tangent test forwards. Where did we need the angle bisector?"] [note="The heading difference from OQ to OA is α, so ∠QMA = α/2 = ∠EKA = ∠PQA modulo 180°. Hence PQ is tangent. The bisector supplied the vertical radius OM. It turned a single parallel into the reflection that revealed the candidate Q."]
# An angle bisector and two intersecting circumcircles
# Source: https://upload.xuanyan.ws/chinese-mathematical-olympiads.pdf#page=63
# 34th CMO, held in 2018. English translation from Chinese.

A = (-4.6, 4.4)
B = (-4, -2)
C = (4, -2)
O = circumcenter(A, B, C) [label_angle=90]
ω = circumcircle(A, B, C) [color=blue]
abc = polygon(A, B, C)
g = bisector(B, A, C) [hidden]
l = line(B, C) [hidden]
E = intersect(parallel(O, g), l)
D = intersect(g, perp(E, l))
K = intersect(ray(B, reflect(C, B)), circle(E, A), along(+))
u = circumcircle(A, D, K) [color=teal, layers=finish]
P = intersect(l, u, other(K)) [layers=finish]
Q = intersect(u, ω, other(A)) [layers=finish]
ad = segment(A, D)
oe = segment(O, E)
de = segment(D, E)
ea = segment(E, A) [color=gray, dash=dashed]
kb = segment(K, B) [color=gray, dash=dashed]
cp = segment(C, P) [color=gray, dash=dashed, layers=finish]
h = mark_right(D, E, C)
m = mark_segment(E, A) [color=gray]
n = mark_segment(E, K) [color=gray]
pq = segment(P, Q) [color=purple, width=2, layers=finish]

oq = segment(O, Q) [color=purple, layers=radius]
oa = segment(O, A) [color=orange, layers=radius]
qa = segment(Q, A) [color=purple, layers=radius]
ka = segment(K, A) [color=orange, layers=radius]

M = intersect(ω, g, other(A)) [color=orange, layers=arc]
om = segment(O, M) [color=orange, width=2, layers=arc]
dm = segment(D, M) [color=orange, layers=arc]

ax = perp_bisector(O, E) [color=purple, dash=dashed, layers=mirror]
od = segment(O, D) [color=teal, width=2, layers=mirror]
aor = segment(A, O) [color=teal, layers=mirror]

ka2 = segment(K, A) [color=orange, layers=kite]
ek = segment(E, K) [color=orange, width=2, layers=kite]
ea2 = segment(E, A) [color=orange, width=2, layers=kite]
dk = segment(D, K) [color=teal, layers=kite]

X = rotate(homothety(D, O, dist(O, A)/dist(O, D)), O, 90) [color=purple, layers=guess]
ox = segment(O, X) [color=purple, width=2, layers=guess]
do2 = segment(D, O) [color=teal, layers=guess]
rx = mark_right(D, O, X) [layers=guess]

dx = segment(D, X) [color=orange, layers=turn]
dk2 = segment(D, K) [color=teal, layers=turn]
xk = segment(X, K) [color=blue, layers=turn]

qm = segment(Q, M) [color=teal, layers=finalCue]

claim tangent(PQ, ω)
claim DE = OA
claim DO = EK
claim DQ = DK
claim perpendicular(DO, OQ)
