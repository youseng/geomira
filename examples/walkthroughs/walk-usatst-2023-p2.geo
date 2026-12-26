@version 2
@writeup "## USA TST 2023 P2\n\nLet $ABC$ be an acute triangle. Let $M$ be the midpoint of side $BC$, and let $E$ and $F$ be the feet of the altitudes from $B$ and $C$, respectively. Suppose that the common external tangents to the circumcircles of triangles $BME$ and $CMF$ intersect at a point $K$, and that $K$ lies on the circumcircle of $ABC$. Prove that line $AK$ is perpendicular to line $BC$.\n"
@title "USA TST 2023 P2 · The height of a tangent intersection"
@layer circle [visible=false]
@layer centres [visible=false]
@layer division [visible=false]
@layer median [visible=false]
@layer mirror [visible=false]
@layer goal [visible=false]
@view step_1 [layers=main,-circle,-centres,-division,-median,-mirror,-goal] [ask="Measure along BC with M as origin and B,C at −1 and 1. Why are B,E,F,C all at distance 1 from M?"] [note="Take the height coordinate toward A. The two right angles at E and F put both feet on the circle with diameter BC. Hence MB = ME = MF = MC = 1. The two given circles with centres U,V now come from isosceles triangles at M."]
@view step_2 [layers=main,circle,-centres,-division,-median,-mirror,-goal] [ask="Write A,B,C for the vertex angles. Why do MU and MV have directions 180° − C and B from the positive base axis?"] [note="The central angle BME on the unit circle is 2C by chord BE, and CMF is 2B similarly. Since these angles are less than 180°, the circumcentres U of BME and V of CMF lie on the respective internal bisector rays. Thus unit vectors in their directions are u = (−cos C, sin C) and v = (cos B, sin B)."]
@view step_3 [layers=main,circle,centres,-division,-median,-mirror,-goal] [ask="The projections of U,V are −1/2 and 1/2. What are the radii r = MU and s = MV? How does K divide UV?"] [note="We get r = 1/(2 cos C), s = 1/(2 cos B). External tangency gives KU/KV = r/s by distances to either tangent. K is the external division point since U,V are on the same side of that tangent. The radii differ since the tangents meet."]
@view step_4 [layers=main,-circle,centres,division,-median,-mirror,-goal] [ask="From K = (rV − sU)/(r−s), why is MK perpendicular to u+v? What is its height?"] [note="Substitute U = ru, V = sv. The vector MK becomes (v−u)/(2(cos B − cos C)). It is perpendicular to u+v because the vectors have equal lengths. Its height is (sin B − sin C)/(2(cos B − cos C)) = −cot((B+C)/2)/2 = −tan(A/2)/2."]
@view step_5 [layers=main,-circle,centres,division,median,-mirror,-goal] [ask="Let N be the midpoint of arc BC away from A. Why is N at height −tan(A/2), and why is AN parallel to u+v?"] [note="N is on the perpendicular bisector of BC, with ∠MBN = A/2. Thus MN = tan(A/2). The sum u+v has direction halfway between B and 180°−C, namely 90° + (B−C)/2. This is the direction from N to A since AN bisects the angle at A. Hence MK ⟂ AN and K is halfway in height between M and N."]
@view step_6 [layers=main,-circle,-centres,-division,median,mirror,-goal] [ask="Reflect K in MN to K′. Why does the height relation imply NK′ ∥ KM, and where does K′ lie?"] [note="If K has coordinates (k,−t), then K′ = (−k,−t) and N = (0,−2t). Thus vector NK′ equals KM. The given incidence K on the circumcircle is now crucial. Reflection in the perpendicular bisector of BC preserves that circle, so K′ lies on it too."]
@view step_7 [layers=main,-circle,-centres,-division,median,mirror,goal] [ask="Since AN ⟂ NK′, which segment is a diameter? Why does that force AK ⟂ BC?"] [note="The right angle at N makes AK′ a diameter. Its midpoint lies on MN, so A and K′ have opposite horizontal coordinates. The reflection also gives K and K′ opposite horizontal coordinates. Therefore A and K have equal horizontal coordinates, as required."]
# A common tangent intersection on a circumcircle
# Source: https://web.evanchen.cc/exams/IMO-2023-TST.pdf

B = (0, -4)
C = (0, 4)
M = midpoint(B, C) [label_angle=335, label_dist=14]
x = param(0.73, 0.85, 0.788)
y = (1-x*x)*sqrt(2/(2*x*x-1))
T = divide(M, C, x) [hidden]
A = rotate(divide(T, C, y/(1-x)), T, 90)
abc = polygon(A, B, C)
E = foot(B, A, C) [label_angle=85, label_dist=21]
F = foot(C, A, B)
be = segment(B, E) [color=gray, dash=dashed]
cf = segment(C, F) [color=gray, dash=dashed]
u = circumcircle(B, M, E) [color=blue]
v = circumcircle(C, M, F) [color=teal]
l = tangent(u, v, along(-), orient(+))
m = tangent(u, v, along(-), orient(-))
K = intersect(l, m)
w = circumcircle(A, B, C) [color=gray]
ak = segment(A, K) [color=purple, layers=goal]

unitcirc = circle(M, B) [color=orange, layers=circle]
r_ME = segment(M, E) [color=orange, layers=circle]
r_MF = segment(M, F) [color=orange, layers=circle]

U = center(u) [color=blue, layers=centres]
V = center(v) [color=teal, layers=centres]
ctr_MU = segment(M, U) [color=orange, layers=centres]
ctr_MV = segment(M, V) [color=orange, layers=centres]

scale = line(U, V) [color=orange, dash=dashed, layers=division]
c_MK = segment(M, K) [color=purple, layers=division]

N = intersect(w, perp_bisector(B, C), opposite_side(A, line(B, C))) [color=orange, layers=median]
arc_AN = segment(A, N) [color=orange, layers=median]
arc_MN = segment(M, N) [color=orange, layers=median]
arc_MK = segment(M, K) [color=orange, layers=median]

K' = reflect(K, line(M, N)) [color=purple, layers=mirror]
ref = segment(N, K') [color=teal, layers=mirror]

diam = segment(A, K') [color=purple, layers=goal]
box = mark_right(A, N, K') [color=orange, layers=goal]
