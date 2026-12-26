@version 2
@writeup "## EGMO 2025 P4\n\nLet $ABC$ be an acute triangle with incentre $I$ and $AB \\neq AC$. Let lines $BI$ and $CI$ intersect the circumcircle of $ABC$ at $P \\neq B$ and $Q \\neq C$, respectively. Consider points $R$ and $S$ such that $AQRB$ and $ACSP$ are parallelograms (with $AQ \\parallel RB$, $AB \\parallel QR$, $AC \\parallel SP$, and $AP \\parallel CS$). Let $T$ be the point of intersection of lines $RB$ and $SC$. Prove that points $R$, $S$, $T$, and $I$ are concyclic.\n"
@title "EGMO 2025 P4 · Adding two pairs of similar vectors"
@layer parts [visible=false]
@layer arcs [visible=false]
@layer pair [visible=false]
@layer add [visible=false]
@layer circle [visible=false]
@view step_1 [layers=main,-parts,-arcs,-pair,-add,-circle] [ask="The lines through T copy the directions AQ and AP. Which angle at I would put R,S,T,I on one circle?"] [note="Use directed angles modulo 180°. The parallelograms give ∠RTS = ∠QAP. Thus we want ∠RIS = ∠QAP. Try to match triangles QAP and RIS by a direct similarity. To understand the new vectors from I, split them at B and C."]
@view step_2 [layers=main,parts,-arcs,-pair,-add,-circle] [ask="In vectors, IR = IB + AQ and IS = IC + AP. Which two pairs would one rotation and scaling have to match?"] [note="A rotation and scaling about the origin of the vector plane preserves sums. Choose the map sending AQ to AP. If it also sends IB to IC, it takes IR to IS, giving the required angle. This leads us to triangles AQP and IBC."]
@view step_3 [layers=main,-parts,arcs,-pair,-add,-circle] [ask="The bisectors put Q and P at arc midpoints. Why does ∠AQP equal ∠IBC?"] [note="The common chord AP of the circumcircle gives ∠AQP = ∠ABP. As B,I,P are collinear and BI bisects ABC, we get ∠ABP = ∠IBC. One more angle will determine the direct similarity."]
@view step_4 [layers=main,-parts,arcs,pair,-add,-circle] [ask="We have ∠AQP = ∠IBC. Which chord at P gives the second matching angle?"] [note="Chord AQ gives ∠APQ = ∠ACQ = ∠ICB by the bisector at C. Thus AQP and IBC are directly similar, with A corresponding to I. In particular, AQ and IB turn through the same angle and scale by the same factor to become AP and IC respectively."]
@view step_5 [layers=main,parts,-arcs,pair,add,-circle] [ask="The map takes AQ to AP and IB to IC. How do the two parallelograms transfer that map to IR and IS?"] [note="Apply the map to IB + AQ. Its image is IC + AP = IS, while its input is IR. Thus ∠RIS = ∠QAP. The angle is nonzero modulo 180°, so R,I,S are noncollinear. The vectors are nonzero since R is across AB from I and S across AC from I."]
@view step_6 [layers=main,-parts,-arcs,-pair,add,circle] [ask="Now ∠RIS = ∠QAP = ∠RTS. Where is T, and what did adding vectors gain us?"] [note="The equal directed angles on chord RS put T on the circle through R,I,S. If T equals one of these points the incidence is immediate. The parallelograms turned two copies of the same similarity into a third one by vector addition."]
# Parallelograms on two angle bisectors

A = (1.4, 4.6)
B = (-4, 0)
C = (4, 0) [label_angle=205, label_dist=8]
abc = polygon(A, B, C)
I = incenter(A, B, C) [label_angle=140, label_dist=6]
ω = circumcircle(A, B, C) [color=blue]
P = intersect(line(B, I), ω, other(B))
Q = intersect(line(C, I), ω, other(C))
s = segment(B, P) [color=gray]
t = segment(C, Q) [color=gray]
R = translate(Q, A, B)
S = translate(P, A, C)
u = polygon(A, Q, R, B) [color=teal]
v = polygon(A, C, S, P) [color=purple]
g = line(R, B) [color=teal, dash=dashed]
h = line(S, C) [color=purple, dash=dashed]
T = intersect(g, h) [label_angle=205, label_dist=7]

c_IB = segment(I, B) [color=orange, layers=parts]
c_BR = segment(B, R) [color=orange, layers=parts]
c_IC = segment(I, C) [color=orange, layers=parts]
c_CS = segment(C, S) [color=orange, layers=parts]

c_AQ = segment(A, Q) [color=blue, layers=arcs]
c_QP = segment(Q, P) [color=blue, layers=arcs]
c_PA = segment(P, A) [color=blue, layers=arcs]

tri_IB = segment(I, B) [color=teal, layers=pair]
tri_BC = segment(B, C) [color=teal, layers=pair]
tri_CI = segment(C, I) [color=teal, layers=pair]

sum_RI = segment(R, I) [color=purple, layers=add]
sum_SI = segment(S, I) [color=purple, layers=add]

common = circumcircle(R, I, S) [color=orange, layers=circle]
