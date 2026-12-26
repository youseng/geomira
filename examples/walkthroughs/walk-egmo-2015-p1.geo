@version 2
@writeup "## EGMO 2015 P1\n\nLet $\\triangle ABC$ be an acute-angled triangle, and let $D$ be the foot of the altitude from $C$. The angle bisector of $\\angle ABC$ intersects $CD$ at $E$ and meets the circumcircle $\\omega$ of triangle $\\triangle ADE$ again at $F$. If $\\angle ADF=45^{\\circ}$, show that $CF$ is tangent to $\\omega$.\n"
@title "EGMO 2015 P1 · A 45° angle identifies an excentre"
@layer diagonal [visible=false]
@layer two [visible=false]
@layer three [visible=false]
@layer seek [visible=false]
@layer end [visible=false]
@view step_1 [layers=main,-diagonal,-two,-three,-seek,-end] [ask="The tangent–chord theorem on FE compares ∠CFE with which angle already visible at D?"] [note="We want ∠CFE = ∠FDE, with the tangent on the C side. Since DA ⟂ DE and ∠ADF = 45°, the latter angle is 45°. The same right angle also explains why F lies on an angle bisector of the two perpendicular lines."]
@view step_2 [layers=main,diagonal,-two,-three,-seek,-end] [ask="Where is F relative to E on line BE? Why is F equally far from lines BD and CD?"] [note="Since ∠ADF is acute, the projection of F on AB lies on the A side of D. On line BE this puts F beyond E from B, above AB and across CD from B. The two 45° angles give equal perpendicular distances from F to BD and CD."]
@view step_3 [layers=main,diagonal,two,-three,-seek,-end] [ask="BF bisects the angle at B. Which third side of triangle BCD is also at that same distance from F?"] [note="On the bisector of DBC, F has equal distances to BD and BC. Thus F is equidistant from all three sidelines. In particular CF is a bisector of the lines CB and CD. The position of F determines which of the two."]
@view step_4 [layers=main,-diagonal,two,three,-seek,-end] [ask="Why is F the excentre opposite B in triangle BCD? Express ∠BCF using ∠BCD."] [note="F lies on the internal bisector at B, outside the triangle across CD. Hence it is on the external bisector at C. Since F is across CD from B and on the D side of BC, ∠BCF = 90° + ∠BCD/2."]
@view step_5 [layers=main,-diagonal,-two,three,seek,-end] [ask="Put ∠CBD = 2t. Then ∠BCF = 135° − t. What is ∠CFE?"] [note="In triangle BCF we also have ∠CBF = t. Its angle at F is therefore 45°. Rays FE and FB coincide, giving ∠CFE = 45° as desired."]
@view step_6 [layers=main,diagonal,-two,-three,seek,end] [ask="Now ∠CFE = ∠FDE = 45°. What makes the converse tangent–chord theorem applicable?"] [note="C and D are on opposite sides of line FE, so this is the angle with chord FE on the required side. Thus CF is tangent at F to the circle through D,E,F, which is ω. The 45° condition supplied both the target angle and the excentre."]
# An altitude, a bisector and a 45° angle

D = (0, 0)
B = (4, 0)
alt = perp(D, line(B, D)) [color=gray, dash=dashed]
C = on(alt, -5/4)
E = intersect(segment(C, D), bisector(D, B, C))
# AD fixes the angle at the second intersection of BE with the circle.
b = dist(D, B)
e = dist(D, E)
A = homothety(B, D, -e * (b + e) / (b * (b - e)))
abc = polygon(A, B, C)
h = segment(C, D) [color=gray]
ω = circumcircle(A, D, E) [color=blue, label="ω"]
F = intersect(ω, line(B, E), other(E))
g = segment(B, F) [color=purple]
f = segment(D, F) [color=gray]
s = segment(C, F) [color=teal, layers=seek]

d_FD = segment(F, D) [color=orange, layers=diagonal]
d_DE = segment(D, E) [color=orange, layers=diagonal]
d_DA = segment(D, A) [color=orange, layers=diagonal]
m_ADF = mark_angle(A, D, F) [color=orange, layers=diagonal]
m_FDE = mark_angle(F, D, E) [color=orange, layers=diagonal]

J = foot(F, A, B) [label="", layers=two]
K = foot(F, C, D) [label="", layers=two]
c_FJ = segment(F, J) [color=purple, layers=two]
c_FK = segment(F, K) [color=purple, layers=two]
r_FJD = mark_right(F, J, D) [color=teal, layers=two]
r_FKD = mark_right(F, K, D) [color=teal, layers=two]

L = foot(F, B, C) [label="", layers=three]
last_FL = segment(F, L) [color=orange, layers=three]
last_CL = segment(C, L) [color=orange, layers=three]
r_FLB = mark_right(F, L, B) [color=teal, layers=three]

main_BF = segment(B, F) [color=teal, layers=seek]
main_BC = segment(B, C) [color=teal, layers=seek]
main_CF = segment(C, F) [color=teal, layers=seek]

pair_FE = segment(F, E) [color=purple, layers=end]
pair_FD = segment(F, D) [color=purple, layers=end]
