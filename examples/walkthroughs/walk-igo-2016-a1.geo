@version 2
@writeup "## IGO 2016 Advanced P1\n\nLet the circles $\\omega$ and $\\omega'$ intersect in $A$ and $B$. Tangent to circle $\\omega$ at $A$ intersects $\\omega'$ in $C$ and tangent to circle $\\omega'$ at $A$ intersects $\\omega$ in $D$. Suppose that the segment $CD$ intersects $\\omega$ and $\\omega'$ in $E$ and $F$, respectively (assume that $E$ is between $F$ and $C$). The perpendicular to $AC$ from $E$ intersects $\\omega'$ in point $P$ and perpendicular to $AD$ from $F$ intersects $\\omega$ in point $Q$ (The points $A, P$ and $Q$ lie on the same side of the line $CD$). Prove that the points $A, P$ and $Q$ are collinear.\n"
@title "IGO 2016 Advanced P1 · Recover two reflected points"
@layer known [visible=true]
@layer base [visible=false]
@layer turns [visible=false]
@layer left [visible=false]
@layer right [visible=false]
@layer answer [visible=false]
@view read [layers=main,known,-base,-turns,-left,-right,-answer] [ask="The segment EP is perpendicular to AC. What extra fact would turn this perpendicular into a reflection?"] [note="If its foot on AC bisects EP, then P is the reflection of E in AC. Instead of calculating the two halves, reflect E first and prove that we get the correct intersection on ω′."]
@view order [layers=main,known,base,-turns,-left,-right,-answer] [ask="Why are the base angles of ACD acute? Compare AC² and AD² with CD² using tangency."] [note="Power gives AC²=CE·CD and AD²=DF·DC. Both are less than CD², so the base angles are acute. Reflecting ray CE in CA therefore puts its image on the A side of CD. Similarly for DF reflected in DA."]
@view turn [layers=main,-known,base,turns,-left,-right,-answer] [ask="Let U be the mirror of E in AC. Why does ∠AUC equal ∠AFC as a directed angle modulo 180°?"] [note="We have ∠AUC=−∠AEC=−∠AED. Tangency of AC to ω makes ∠AED equal to the turn from AC to AD. Tangency of AD to ω′ makes ∠AFC equal to the reverse turn. Thus A,U,C,F lie on ω′."]
@view identify [layers=main,known,-base,-turns,left,-right,-answer] [ask="The mirror lies on ω′ and EU ⟂ AC. Why is it P? What happens with the mirror of F in AD?"] [note="The order C,E,F,D puts E inside ω′ and F inside ω. Each perpendicular therefore has just one crossing on the A side of CD. So U=P, and exchanging the roles shows that Q is the reflection of F in AD."]
@view add [layers=main,known,-base,-turns,left,right,-answer] [ask="We have ∠CAP = ∠CAE and ∠DAQ = ∠DAF. What do the tangent–chord theorems make these two angles?"] [note="They equal ∠ADC and ∠ACD respectively. For the first, the angle between AC and AE subtends chord AE at D. For the second, use AD and AF with vertex C. Both reflected rays lie outside the wedge CAD on opposite sides."]
@view finish [layers=main,known,-base,-turns,-left,-right,answer] [ask="The two base angles and ∠CAD sum to 180°. Which hypothesis selected the two opposite rays at A?"] [note="The rays AP,AQ therefore form a line. The same-side condition picked the reflected crossings from the two perpendicular secants. Without it, choosing the other intersection would lose the reflection argument."]
# A common secant and perpendiculars to two tangents

O_1 = (-2, 0) [hidden]
O_2 = (2, 0) [hidden]
A = (-0.5, -3.3)
ω = circle(O_1, A) [color=blue, label="ω"]
ω' = circle(O_2, A) [color=teal, label="ω'"]
B = intersect(ω, ω', other(A))
C = intersect(tangent(A, ω), ω', other(A))
D = intersect(tangent(A, ω'), ω, other(A))
s_1 = segment(A, C) [color=blue]
s_2 = segment(A, D) [color=teal]
s_3 = segment(C, D)
E = intersect(s_3, ω, other(D))
F = intersect(s_3, ω', other(C))
P = intersect(perp(E, s_1), ω', same_side(A, line(C, D))) [layers=known]
Q = intersect(perp(F, s_2), ω, same_side(A, line(C, D)))
s_4 = segment(E, P) [color=gray, layers=known]
s_5 = segment(F, Q) [color=gray]
s_6 = segment(P, Q) [color=purple, layers=answer]

ae = segment(A, E) [color=purple, layers=base]
af = segment(A, F) [color=purple, layers=base]

U = reflect(E, line(A, C)) [color=orange, layers=turns]
eu = segment(E, U) [color=orange, layers=turns]
cu = segment(C, U) [color=orange, layers=turns]
au = segment(A, U) [color=orange, layers=turns]

L = foot(E, A, C) [layers=left]
ap = segment(A, P) [color=purple, layers=left]
ae2 = segment(A, E) [color=purple, layers=left]
m1 = mark_segment(E, L) [color=blue, layers=left]
m2 = mark_segment(P, L) [color=blue, layers=left]

R = foot(F, A, D) [layers=right]
aq = segment(A, Q) [color=orange, layers=right]
af2 = segment(A, F) [color=orange, layers=right]
m3 = mark_segment(F, R, 2) [color=teal, layers=right]
m4 = mark_segment(Q, R, 2) [color=teal, layers=right]

claim on(U, ω')
claim EL = PL
claim FR = QR
claim collinear(A, P, Q)
