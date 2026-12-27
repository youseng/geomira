@version 2
@writeup "## ISL 2010 G1\n\nLet $ABC$ be an acute triangle with $D,E,F$ the feet of the altitudes lying on $BC,CA,AB$ respectively. One of the intersection points of the line $EF$ and the circumcircle is $P$. The lines $BP$ and $DF$ meet at point $Q$.\n\nProve that $AP=AQ$.\n"
@title "ISL 2010 G1"
# A line through two altitude feet
# The two views show the two intersections P. Open Objects to check AP = AQ independently for each one.

@layer first [visible=true]
@layer second [visible=false]
@view one [layers=main,first,-second] [note="One intersection of EF with the circumcircle. Keep ABC acute and Q finite."]
@view two [layers=main,second,-first] [note="The other intersection, with Q built again. Both distances are tested separately."]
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
s_5 = segment(D, F) [color=teal]
P = intersect(l, w, along(-)) [layers=first]
Q = intersect(line(B, P), line(D, F)) [layers=first]
s_4 = segment(B, P) [color=teal, layers=first]
t_1 = segment(Q, P) [color=teal, dash=dashed, layers=first]
t_2 = segment(Q, F) [color=teal, dash=dashed, layers=first]
s_6 = segment(A, P) [color=purple, layers=first]
s_7 = segment(A, Q) [color=purple, layers=first]

P_2 = intersect(l, w, other(P)) [label="P", layers=second]
Q_2 = intersect(line(B, P_2), line(D, F)) [label="Q", layers=second]
s_8 = segment(B, P_2) [color=teal, layers=second]
t_3 = segment(Q_2, P_2) [color=teal, dash=dashed, layers=second]
t_4 = segment(Q_2, F) [color=teal, dash=dashed, layers=second]
s_9 = segment(A, P_2) [color=purple, layers=second]
s_10 = segment(A, Q_2) [color=purple, layers=second]

claim AP = AQ
claim AP_2 = AQ_2
