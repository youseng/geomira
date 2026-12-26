@version 2
@writeup "## ISL 2015 G3\n\nLet $ABC$ be a triangle with $\\angle C=90^\\circ$, and let $H$ be the foot of the altitude from $C$. A point $D$ is chosen inside the triangle $CBH$ so that $CH$ bisects $AD$. Let $P$ be the intersection point of the lines $BD$ and $CH$. Let $\\omega$ be the semicircle with diameter $BD$ that meets the segment $CB$ at an interior point. A line through $P$ is tangent to $\\omega$ at $Q$.\n\nProve that the lines $CQ$ and $AD$ meet on $\\omega$.\n"
@title "ISL 2015 G3 · Matching two semicircles by a projection ratio"
@layer feet [visible=false]
@layer radius [visible=false]
@layer matched [visible=false]
@layer result [visible=false]
@view compare [layers=main,-feet,-radius,-matched,-result] [ask="The triangles ABC and DBQ are right at C and Q. If we map BA to BD by a rotation and scaling, where should H go?"] [note="The direct similarity centred at B taking A to D maps the semicircle through C to ω. Both lie on the same oriented side of their diameter from B. It takes H to the foot L of Q on DB if AH/HB = DL/LB. This would send C to Q."]
@view altitude [layers=main,feet,-radius,-matched,-result] [ask="For L the foot of Q on DB we want AH/HB = DL/LB. Drop DK ⟂ AB. Where does the midpoint of AD project?"] [note="The midpoint projects to H, so AH = HK. A parallel projection of segment PB onto HB sends D to K. Thus AH/HB = HK/HB = PD/PB. We now need DL/LB = PD/PB."]
@view radius [layers=main,feet,radius,-matched,-result] [ask="AH = HK gives AH/HB = PD/PB by projection. With O the midpoint of BD, how does the tangent at Q relate OL, OQ and OP?"] [note="Triangle OQP is right at Q, and L is the foot on its hypotenuse. The leg theorem gives OP · OL = OQ². Since OQ = OD and OP > OD, L is between D and O."]
@view ratio [layers=main,-feet,radius,-matched,-result] [ask="Put OQ = r. Since OL = r²/OP, what is the ratio DL/LB = (r − OL)/(r + OL)?"] [note="After cancelling r/OP the ratio is (OP − r)/(OP + r) = PD/PB. Hence DL/LB = AH/HB. The feet divide the diameters in corresponding ratios."]
@view rotate [layers=main,feet,-radius,matched,-result] [ask="Now DL/LB = AH/HB, so the similarity about B sends A to D and C to Q. How can we compare ABD and CBQ?"] [note="The feet correspond, and the chosen semicircles fix which side contains C and Q. Thus the same turn and scale take BA to BD and BC to BQ. Consequently BA/BD = BC/BQ and ∠ABD = ∠CBQ. Thus ABD and CBQ are directly similar, giving ∠ADB = ∠CQB modulo 180°."]
@view target [layers=main,-feet,-radius,matched,result] [ask="Now ∠ADB = ∠CQB. Take T as the foot of B on AD. Why is T on the required half of the diameter circle?"] [note="D lies inside triangle ABC and hence inside the disk of diameter AB. Thus ∠ADB is obtuse, so the foot T is beyond D from A. Since BD separates A and C, T is on the side containing C. The right angle BTD puts T on ω."]
@view check [layers=main,-feet,-radius,-matched,result] [ask="T is on ω. How does the chord TB now force C, Q and T onto one line?"] [note="If T = Q we are done. Otherwise ∠TQB = ∠TDB = ∠ADB = ∠CQB modulo 180°, so QT and QC coincide. Also C is off AD because D is interior. Thus T is the required intersection."]
# A semicircle and a tangent from an altitude

A = (-2, 0)
B = (6, 0)
C = on(diameter_circle(A, B), 120)
abc = polygon(A, B, C)
H = foot(C, A, B)
D = on(parallel(reflect(A, H), line(C, H)), -2/5)
P = intersect(line(B, D), line(C, H))
s_1 = segment(C, H) [color=gray]
s_2 = segment(A, D) [color=gray]
s_3 = segment(B, P) [color=gray]
U = foot(D, C, B) [hidden]
ω = arc(B, U, D) [color=blue, label="ω"]
Q = tangent_point(P, ω, same_side(C, line(B, D)))
s_4 = segment(P, Q) [color=teal]
s_5 = segment(C, Q) [color=teal]

g = arc(A, C, B) [color=orange, layers=feet]
K = foot(D, A, B) [layers=feet]
dk = segment(D, K) [color=gray, layers=feet]
rm = mark_right(D, K, B) [layers=feet]
ah = mark_segment(A, H) [layers=feet]
hk = mark_segment(H, K) [layers=feet]

O = midpoint(B, D) [layers=radius]
L = foot(Q, B, D) [layers=radius]
oq = segment(O, Q) [color=orange, layers=radius]
ql = segment(Q, L) [color=purple, layers=radius]
sq = mark_right(P, Q, O) [layers=radius]
sl = mark_right(Q, L, O) [layers=radius]

t1 = polygon(A, B, D) [color=teal, layers=matched]
t2 = polygon(C, B, Q) [color=purple, layers=matched]

T = foot(B, A, D) [layers=result]
td = segment(D, T) [color=orange, layers=result]
bt = segment(B, T) [color=orange, layers=result]
rt = mark_right(B, T, D) [layers=result]
ct = segment(C, T) [color=teal, layers=result]
