@version 2
@writeup "## IGO 2016 Intermediate P2\n\nLet two circles $C_1$ and $C_2$ intersect in points $A$ and $B$. The tangent to $C_1$ at $A$ intersects $C_2$ in $P$ and the line $PB$ intersects $C_1$ for the second time in $Q$ (suppose that $Q$ is outside $C_2$). The tangent to $C_2$ from $Q$ intersects $C_1$ and $C_2$ in $C$ and $D$, respectively (The points $A$ and $D$ lie on different sides of the line $PQ$). Show that $AD$ is bisector of the angle $CAP$.\n"
@title "IGO 2016 Intermediate P2 · Check the angle order at both tangents"
@layer links [visible=false]
@layer split [visible=false]
@layer chords [visible=false]
@layer angleQ [visible=false]
@layer goal [visible=false]
@view start [layers=main,-links,-split,-chords,-angleQ,-goal] [ask="On line PQ which point is between the other two? Use both the tangency at A and the location of Q."] [note="P is outside the first circle because PA is tangent. Q is outside the second by hypothesis. Thus neither P nor Q is between the other two points, leaving the order Q,B,P. Draw AB and QA to link the two tangencies."]
@view first [layers=main,links,-split,-chords,-angleQ,-goal] [ask="Call ∠BAP α. Why does the tangent at A give ∠AQP=α, and how do we know α is acute?"] [note="The tangent–chord theorem gives ∠BAP=∠BQA, using the order Q,B,P. Also PA²=PB·PQ<PQ². In triangle APQ the angle at Q cannot reach 90° since PA is shorter than PQ. This bound will resolve a possible supplement."]
@view split [layers=main,links,split,-chords,-angleQ,-goal] [ask="Write δ=∠DAP and ε=∠BAD. Why is α their sum? Which angles at B and P equal δ and ε?"] [note="A and D are opposite across BP, so D lies on the arc BP of the second circle away from A. The ray AD lies inside ∠BAP. Thus α=δ+ε. Chord DP gives ∠DBP=δ, and chord BD gives ∠BPD=ε."]
@view second [layers=main,links,split,chords,-angleQ,-goal] [ask="In triangle QBD the angle at B is 180°−δ. Which angle does the tangent QD give at D, and what remains at Q?"] [note="The tangent and chord DB give ∠BDQ=ε or its supplement. Since ∠QBD is obtuse and ε<90°, only ε is possible. Hence ∠PQD=δ−ε."]
@view double [layers=main,links,split,chords,angleQ,-goal] [ask="The rays QA and QD straddle QP. What is ∠AQD, and how can the tangent AP transport it back to A?"] [note="Adding gives ∠AQD=α+δ−ε=2δ<180°. On the first circle the tangent–chord theorem gives the directed line angle from AP to AC equal modulo 180° to that from QA to QC, hence from QA to QD. This works even if C is on the opposite ray."]
@view inside [layers=main,-links,split,-chords,-angleQ,goal] [ask="Why does this directed equality give the internal angle bisector, with no ambiguity from a supplement?"] [note="Place Q to the left of P and A above PQ. The turn QA to QD is clockwise through 2δ. The tangent AP has B and C on the same side, so AP to AC also turns clockwise through an angle below 180°. These angles must agree. The ray AD turns clockwise by δ from AP inside ∠BAP, giving ∠CAD=∠DAP."]
# Tangents at a common point and from an exterior point

O_1 = (-2, 0) [hidden]
O_2 = (2, 0) [hidden]
A = (-0.9, 1.7)
c_1 = circle(O_1, A) [color=blue, label="C_1", label_angle=129, label_dist=42]
c_2 = circle(O_2, A) [color=teal, label="C_2"]
B = intersect(c_1, c_2, other(A))
g = tangent(A, c_1) [color=blue]
P = intersect(g, c_2, other(A))
Q = intersect(line(P, B), c_1, other(B))
s_1 = segment(P, Q)
D = tangent_point(Q, c_2, opposite_side(A, line(P, Q)))
h = line(Q, D) [color=teal]
C = intersect(h, c_1, other(Q))
s_2 = segment(A, C)
s_3 = segment(A, D) [color=purple, layers=split]

ab = segment(A, B) [color=orange, layers=links]
aq = segment(A, Q) [color=orange, layers=links]

bd = segment(B, D) [color=blue, layers=chords]
pd = segment(P, D) [color=blue, layers=chords]
q1 = mark_angle(P, Q, D) [color=teal, layers=chords]

aqd = mark_angle(A, Q, D) [color=orange, layers=angleQ]

m1 = mark_angle(C, A, D) [color=purple, layers=goal]
m2 = mark_angle(D, A, P) [color=purple, layers=goal]

claim ∠CAD = ∠DAP
