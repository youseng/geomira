@version 2
@writeup "## China TST 2016 P1\n\n$ABCDEF$ is a cyclic hexagon with $AB=BC=CD=DE$. $K$ is a point on segment $AE$ satisfying $\\angle BKC=\\angle KFE, \\angle CKD = \\angle KFA$. Prove that $KC=KF$.\n"
@title "China TST 2016 P1 · Construct the missing endpoint by symmetry"
@layer given [visible=true]
@layer sumCue [visible=false]
@layer circleCue [visible=false]
@layer newG [visible=false]
@layer chord [visible=false]
@layer mirror [visible=false]
@layer identify [visible=false]
@layer done [visible=false]
@view first [layers=main,given,-sumCue,-circleCue,-newG,-chord,-mirror,-identify,-done] [ask="To prove KC = KF, what else must lie on the perpendicular bisector of CF? Where might you find a perpendicular to it?"] [note="O is already on that bisector. We want the line OK perpendicular to CF. Keep the easy case K = O aside. Let each of the four equal arcs measure δ, so 0° < δ < 90°."]
@view sum [layers=main,given,sumCue,-circleCue,-newG,-chord,-mirror,-identify,-done] [ask="Add the two angle conditions. Which pair of points sees BD under the same angle?"] [note="Ray KC is inside ∠BKD and FK is inside ∠EFA. Thus ∠BKD = ∠EFA = 2δ = ∠BOD. Both K and O are on the side of BD away from C, so B,K,D,O are concyclic."]
@view bis [layers=main,-given,sumCue,circleCue,-newG,-chord,-mirror,-identify,-done] [ask="Which angle bisector at K contains O? Why does the choice of arc matter?"] [note="OB = OD. On this new circle O is the midpoint of the arc BD containing K. Thus OK is the external bisector of ∠BKD. The internal bisector is perpendicular to OK."]
@view make [layers=main,-given,-sumCue,circleCue,newG,-chord,-mirror,-identify,-done] [ask="Read AE horizontally to the right with C above. Take G on the lower arc AE with GE parallel to KD. Why does this point exist?"] [note="Write u,w,v for the headings of KB, KC, KD. Then 0 < v < w < u < 180° and u−v = 2δ. On that arc, the heading of GE increases from 0° to 180°−2δ as G goes from A to E. So v specifies a unique G."]
@view perp [layers=main,-given,-sumCue,-circleCue,newG,chord,-mirror,-identify,-done] [ask="What is the heading of GC? Relate it to the bisector just found."] [note="The arc CE through D has measure 2δ, so ∠CGE = δ. Thus GC has heading v+δ = (u+v)/2. It is parallel to the internal bisector at K. Therefore OK is the perpendicular bisector of CG and KG = KC."]
@view mirror [layers=main,-given,-sumCue,-circleCue,newG,chord,mirror,-identify,-done] [ask="Use this isosceles triangle to recover the angle condition at G. Which direction is the reflection of KC across a parallel to GC?"] [note="The reflected line has heading u+v−w. It is the line GK since reflection in OK swaps C and G, and the two mirrors are perpendicular. From G both K and E are above it. Thus the directed turn GE to GK is u−w = ∠BKC."]
@view unique [layers=main,-given,-sumCue,-circleCue,newG,-chord,-mirror,identify,-done] [ask="What prevents the given F from being a different point with the same prescribed angle?"] [note="F and G lie below KE and see KE under the same angle. They must lie on the same circle through K and E. This circle differs from the original since K is interior, so its second intersection is unique. Hence F = G."]
@view close [layers=main,given,-sumCue,-circleCue,-newG,-chord,-mirror,-identify,done] [ask="What was the role of the sum of the angles? What was the role of either single angle?"] [note="The sum gave the auxiliary circle and the perpendicular bisector. A single angle then identified the predicted endpoint as F. If K = O, KC and KF are radii and none of the extra construction is needed."]
# A point on the diagonal of a cyclic hexagon
# Source: https://artofproblemsolving.com/community/c6h1212538p6016817
# Test 1, Day 1, Problem 1.

O = (0, 0)
ω = circle(O, 5) [color=blue]
C = on(ω, 90)
B = on(ω, 129)
D = reflect(B, line(O, C))
A = reflect(C, line(O, B))
E = reflect(C, line(O, D))
ae = segment(A, E)
K = intersect(circumcircle(B, D, O), line(A, E), near(E))
g = rotate(perp(E, line(K, E)), E, -angle(B, K, C)) [hidden]
H = intersect(g, perp_bisector(K, E)) [hidden]
F = intersect(ω, circle(H, E), other(E)) [layers=given]
p = polygon(A, B, C, D, E, F) [layers=given]
bk = segment(B, K)
dk = segment(D, K)
kc = segment(K, C) [color=purple, width=2]
kf = segment(K, F) [color=purple, width=2, layers=given]
ab = mark_segment(A, B, 2)
bc = mark_segment(B, C, 2)
cd = mark_segment(C, D, 2)
de = mark_segment(D, E, 2)
x = mark_angle(B, K, C) [color=teal, layers=given]
y = mark_angle(K, F, E) [color=teal, layers=given]
z = mark_angle(C, K, D) [color=blue, layers=given]
w = mark_angle(K, F, A) [color=blue, layers=given]

bo = segment(B, O) [color=orange, layers=sumCue]
do1 = segment(D, O) [color=orange, layers=sumCue]
bd = segment(B, D) [color=gray, layers=sumCue]

aux = circumcircle(B, D, O) [color=purple, layers=circleCue]
ok = line(O, K) [color=orange, layers=circleCue]
bis = bisector(B, K, D) [color=purple, dash=dashed, layers=circleCue]

G = intersect(ω, parallel(E, line(K, D)), other(E)) [color=teal, layers=newG]
ge = segment(G, E) [color=teal, width=2, layers=newG]
kd = segment(K, D) [color=teal, width=2, layers=newG]

gc = segment(G, C) [color=purple, layers=chord]
lineKO = line(K, O) [color=orange, dash=dashed, layers=chord]
mid = segment(O, midpoint(C, G)) [color=orange, width=2, layers=chord]

kg = segment(K, G) [color=teal, layers=mirror]
ck = segment(C, K) [color=orange, layers=mirror]

arcK = circumcircle(G, E, K) [color=purple, layers=identify]
gk = segment(G, K) [color=teal, layers=identify]

cf = segment(C, F) [color=purple, layers=done]
ok2 = line(O, K) [color=orange, layers=done]

claim KC = KF
claim BKDO cyclic
claim parallel(FE, KD)
claim perpendicular(CF, OK)
