@version 2
@writeup "## JBMO 2026 P4\n\nLet $ABC$ be a triangle with $AB \\neq AC$ and let $I$ be its incenter. Let $P$ and $Q$ be points inside triangle $ABC$ such that $PB = PC > QC = QB$. Lines $BP$ and $CQ$ meet at $X$. Suppose that line $AI$ is tangent to the circumcircle of triangle $IPQ$. Prove that the circumcircles of triangles $ABQ, ACP$ and $PQX$ have a common point.\n"
@title "JBMO 2026 P4 · Turning tangency into an angle sum"
@layer mid [visible=false]
@layer pair [visible=false]
@layer lines [visible=false]
@layer two [visible=false]
@layer join [visible=false]
@layer final [visible=false]
@view step_1 [layers=main,-mid,-pair,-lines,-two,-join,-final] [ask="Let M be the midpoint of the circumcircle arc BC away from A. Why is M on both AI and PQ?"] [note="AM is the internal bisector at A. Both P and Q are equidistant from B and C, so PQ is the perpendicular bisector of BC and contains M too. The two lines differ since AB ≠ AC. We can therefore take the power of M to the circle through I,P,Q."]
@view step_2 [layers=main,mid,-pair,-lines,-two,-join,-final] [ask="Tangency gives MP·MQ = MI². Why is MI also equal to MB?"] [note="The exterior angle MIB of AIB is (A + B)/2. Also ∠MBI = ∠MBC + ∠CBI = (A + B)/2 because chord MC subtends A/2. Thus MI = MB. Now MP·MQ = MB², which gives a similarity since P and Q lie on the same ray from M."]
@view step_3 [layers=main,mid,pair,-lines,-two,-join,-final] [ask="Put x = ∠PBC and y = ∠QBC. Why does similarity of MBP and MQB give x + y = 90° − A/2?"] [note="At M the triangles have the same angle, and MB/MP = MQ/MB. Thus ∠MBP = ∠MQB. The first is A/2 + x. The second is 90° − y because MQ is perpendicular to BC and Q lies on the opposite side of BC from M. Hence 2(x + y) = B + C."]
@view step_4 [layers=main,mid,pair,lines,-two,-join,-final] [ask="Now look for the second common point Y of ABQ and ACP. Which angle at Y would place Y on PQX?"] [note="Use directed angles modulo 180°, with B left of C and A above. We want ∠QYP = ∠QXP. Since CQ has direction −y and BP has direction x relative to BC, ∠QXP = x + y. We will calculate the same angle at Y by splitting it along YA."]
@view step_5 [layers=main,-mid,-pair,lines,two,-join,-final] [ask="How do the two circles give ∠QYA and ∠AYP in terms of B,C,x,y?"] [note="By the two chords QA and AP, ∠QYA = ∠QBA = B − y and ∠AYP = ∠ACP = C − x. Here CP has direction −x by the equal lengths PB = PC. If Y is already P or Q, it lies on the third circle immediately."]
@view step_6 [layers=main,-mid,-pair,-lines,two,join,-final] [ask="Adding gives ∠QYP = B + C − x − y. Where does the angle sum from tangency finish the argument?"] [note="Since B + C = 2(x + y), we have ∠QYP = x + y = ∠QXP. This places Y on PQX, as wanted. If Y happens to be X there is nothing to check."]
@view step_7 [layers=main,-mid,-pair,-lines,two,join,final] [ask="What if the first two circles are tangent at A instead of giving a distinct second point?"] [note="They cannot coincide, since otherwise the circumcircle of ABC would contain an interior point. In the tangent case take Y = A and read the line YA as the common tangent. The tangent–chord theorem gives the same two directed angles after splitting ∠QAP, so A lies on PQX."]
# Two interior points and a tangent at the incentre

A = (-0.6, 5)
B = (-4, 0)
C = (4, 0)
abc = polygon(A, B, C)
I = incenter(A, B, C) [label_angle=200]
a = line(A, I) [color=gray]
l = perp_bisector(B, C) [color=gray, dash=dashed]
P = on(l, 33/80) [label_angle=195, label_dist=17]
O = intersect(perp(I, a), perp_bisector(I, P)) [hidden]
ω = circle(O, I) [color=gray]
Q = intersect(ω, l, other(P)) [label_angle=20, label_dist=15]
X = intersect(line(B, P), line(C, Q)) [label_angle=250]
b = segment(B, P)
c = segment(C, X)
u = circumcircle(A, B, Q) [color=blue, layers=two]
v = circumcircle(A, C, P) [color=teal, layers=two]
w = circumcircle(P, Q, X) [color=purple, layers=final]
Y = intersect(u, v, other(A)) [color=purple, label_angle=35, label_dist=8, layers=two]

outer = circumcircle(A, B, C) [color=gray, dash=dashed, layers=mid]
M = intersect(outer, a, other(A)) [color=orange, layers=mid]
mid_MB = segment(M, B) [color=orange, layers=mid]
mid_MI = segment(M, I) [color=orange, layers=mid]
mid_MQ = segment(M, Q) [color=orange, layers=mid]

pair_BP = segment(B, P) [color=purple, layers=pair]
pair_BQ = segment(B, Q) [color=purple, layers=pair]
pair_MP = segment(M, P) [color=purple, layers=pair]

lin_BQ = segment(B, Q) [color=orange, layers=lines]
lin_CP = segment(C, P) [color=orange, layers=lines]
lin_PX = segment(P, X) [color=orange, layers=lines]
lin_QX = segment(Q, X) [color=orange, layers=lines]

sum_YP = segment(Y, P) [color=orange, layers=join]
sum_YQ = segment(Y, Q) [color=orange, layers=join]
sum_YA = segment(Y, A) [color=orange, layers=join]
