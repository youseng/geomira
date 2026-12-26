@version 2
@writeup "## ISL 2010 G1\n\nLet $ABC$ be an acute triangle with $D,E,F$ the feet of the altitudes lying on $BC,CA,AB$ respectively. One of the intersection points of the line $EF$ and the circumcircle is $P$. The lines $BP$ and $DF$ meet at point $Q$.\n\nProve that $AP=AQ$.\n"
@title "ISL 2010 G1 · One angle, two possible crossings"
@layer base [visible=false]
@layer circle [visible=false]
@layer other [visible=false]
@layer equal [visible=false]
@view read [layers=main,-base,-circle,-other,-equal] [ask="P could be either intersection with EF. To avoid deciding what lies between what, how would you express AP = AQ using lines?"] [note="Use directed angles modulo 180°. For distinct P,Q we want (PA,PQ) = (QP,QA). If P and Q coincide, the lengths are equal already. Try to move the first angle off P using the original circle."]
@view chord [layers=main,base,-circle,-other,-equal] [ask="Because P,Q,B are aligned, (PA,PQ) = (CA,CB). Which pair of altitude feet could transfer that angle to F?"] [note="The right angles AFC and ADC place A, F, D, C on a circle with diameter AC. Thus (FA,FD) = (CA,CD) = (CA,CB). Use Q on FD."]
@view bridge [layers=main,base,circle,-other,-equal] [ask="(PA,PQ) = (FA,FQ) makes A, P, Q, F cyclic. How does this help with the angle at Q?"] [note="Now (QP,QA) = (FP,FA). This uses the chord PA of the new circle. We need a reason why this last angle at F also equals (CA,CB). Look for a diameter through B."]
@view feet [layers=main,-base,circle,other,-equal] [ask="B,C,E,F share the circle on BC. Which two of its chords let you read (FP,FA)?"] [note="Since F,P,E are aligned and F,A,B are aligned, (FP,FA) = (FE,FB) = (CE,CB) = (CA,CB). This gives the other base angle of APQ."]
@view finish [layers=main,-base,circle,-other,equal] [ask="Both base angles are equal, hence AP = AQ. At what point in the proof did we choose a particular crossing P?"] [note="Nowhere. All angles are directed between lines. Switching P reverses some rays but preserves each line-angle identity. The two right-angle circles were used at different ends of the argument."]
# A line through two altitude feet

A = (-2, 5.8)
B = (-4, 0)
C = (4, 0)
abc = polygon(A, B, C)
D = foot(A, B, C)
E = foot(B, C, A)
F = foot(C, A, B)
s_1 = segment(A, D) [color=gray, dash=dashed]
s_2 = segment(B, E) [color=gray, dash=dashed]
s_3 = segment(C, F) [color=gray, dash=dashed]
w = circumcircle(A, B, C) [color=blue]
l = line(E, F) [color=teal]
P = intersect(l, w, along(-))
Q = intersect(line(B, P), line(D, F))
s_4 = segment(B, P) [color=teal]
s_5 = segment(D, F) [color=teal]
s_6 = segment(A, P) [color=purple]
s_7 = segment(A, Q) [color=purple]

ac = diameter_circle(A, C) [color=orange, dash=dashed, layers=base]
bq = line(B, Q) [color=teal, layers=base]
dq = line(D, Q) [color=teal, layers=base]

bridge = circumcircle(A, P, F) [color=purple, dash=dashed, layers=circle]
pq = segment(P, Q) [color=orange, layers=circle]

bc = diameter_circle(B, C) [color=orange, dash=dashed, layers=other]
fb = segment(F, B) [color=teal, layers=other]
fe = segment(F, E) [color=teal, layers=other]

l1 = mark_segment(A, P) [color=purple, layers=equal]
l2 = mark_segment(A, Q) [color=purple, layers=equal]

claim on(Q, bridge)
claim AP = AQ
