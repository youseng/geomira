@version 2
@writeup "## EGMO 2022 P1\n\nLet $ABC$ be an acute-angled triangle in which $BC<AB$ and $BC<CA$. Let point $P$ lie on segment $AB$ and point $Q$ lie on segment $AC$ such that $P \\neq B, Q \\neq C$ and $BQ=BC=CP$. Let $T$ be the circumcentre of triangle $APQ, H$ the orthocentre of triangle $ABC$, and $S$ the point of intersection of the lines $BQ$ and $CP$. Prove that $T, H$ and $S$ are collinear.\n"
@title "EGMO 2022 P1 · Two centres on a hidden bisector"
@layer feet [visible=false]
@layer bis [visible=false]
@layer central [visible=false]
@layer ring [visible=false]
@layer answer [visible=false]
@view step_1 [layers=main,-feet,-bis,-central,-ring,-answer] [ask="Which familiar triangle centre could H be if we change our triangle from ABC to BSC?"] [note="Look for angle bisectors. As BQ = BC, the perpendicular from B to CQ is the bisector of QBC. But CQ lies on AC, so this same perpendicular is an altitude of ABC. The other equal pair works at C."]
@view step_2 [layers=main,feet,-bis,-central,-ring,-answer] [ask="BH bisects SBC and CH bisects BCS. What does this say about SH and the opposite rays SP,SQ?"] [note="H is the incentre of BSC. Therefore SH bisects BSC. Since S is inside the convex quadrilateral BPQC, the lines BQ and CP split there into opposite rays. The line SH also bisects the vertical angle PSQ. Look for T on its bisector."]
@view step_3 [layers=main,feet,bis,-central,-ring,-answer] [ask="T is equidistant from P and Q. If P,T,Q,S were cyclic, why would ST bisect PSQ?"] [note="TP = TQ makes T an arc midpoint of PQ on that circle. Also T is on the side of PQ containing A, since ∠PAQ is acute. S lies on the other side. Thus the arc through T is the one cut by the internal bisector of PSQ. It remains to establish the new circle."]
@view step_4 [layers=main,-feet,-bis,central,-ring,-answer] [ask="The centre T of the original circle gives ∠PTQ = 2∠A. Can you calculate ∠PSQ from B and C?"] [note="Triangle BQC has base angles C at Q and C. Thus ∠SBC = 180° − 2C. Likewise ∠BCS = 180° − 2B from BCP. Hence ∠PSQ = ∠BSC = 2B + 2C − 180° = 180° − 2A."]
@view step_5 [layers=main,-feet,-bis,central,ring,-answer] [ask="Now ∠PSQ + ∠PTQ = 180°. How can we finish using the two equal radii?"] [note="The supplementary angles on opposite sides of PQ give a common circle through P,T,Q,S. Equal chords PT and TQ cut off equal arcs on the arc away from S, so ST bisects PSQ."]
@view step_6 [layers=main,-feet,bis,-central,ring,answer] [ask="The line ST bisects PSQ and SH bisects BSC. Why do they form a single line?"] [note="The internal bisectors of vertical angles are opposite rays. Thus S, H and T are collinear. Two equalities had different jobs here. The given lengths located the incentre, and the equal radii located the arc midpoint."]
# An orthocentre and a circumcentre on two crossing chords

A = (-1.1, 10.2)
B = (-4, 0)
C = (4, 0)
abc = polygon(A, B, C)
P = intersect(circle(C, B), segment(A, B), other(B))
Q = intersect(circle(B, C), segment(A, C), other(C))
T = circumcenter(A, P, Q) [label_angle=180]
H = orthocenter(A, B, C)
u = segment(B, Q) [color=teal]
v = segment(C, P) [color=teal]
S = intersect(u, v) [label_angle=200, label_dist=12]
s = segment(P, Q)
ω = circumcircle(A, P, Q) [color=blue]
h = segment(A, H) [color=gray, dash=dashed]

E = midpoint(C, Q) [color=orange, layers=feet]
F = midpoint(B, P) [color=orange, layers=feet]
c_BE = segment(B, E) [color=orange, layers=feet]
c_CF = segment(C, F) [color=orange, layers=feet]
r_BEC = mark_right(B, E, C) [color=teal, layers=feet]
r_CFB = mark_right(C, F, B) [color=teal, layers=feet]

c_SH = segment(S, H) [color=teal, layers=bis]

c_TP = segment(T, P) [color=purple, layers=central]
c_TQ = segment(T, Q) [color=purple, layers=central]
m_PTQ = mark_angle(P, T, Q) [color=orange, layers=central]
m_PSQ = mark_angle(P, S, Q) [color=orange, layers=central]

ring_c = circumcircle(P, Q, S) [color=teal, layers=ring]
ch_TP = segment(T, P) [color=teal, layers=ring]
ch_TQ = segment(T, Q) [color=teal, layers=ring]

c_TS = segment(T, S) [color=orange, layers=answer]
