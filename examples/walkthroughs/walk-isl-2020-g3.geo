@version 2
@writeup "## ISL 2020 G3\n\nLet $ABCD$ be a convex quadrilateral with $\\angle ABC>90^\\circ$, $\\angle CDA>90^\\circ$, and $\\angle DAB=\\angle BCD$. Denote by $E$ and $F$ the reflections of $A$ in lines $BC$ and $CD$, respectively. Suppose that the segments $AE$ and $AF$ meet the line $BD$ at $K$ and $L$, respectively.\n\nProve that the circumcircles of triangles $BEK$ and $DFL$ are tangent to each other.\n"
@title "ISL 2020 G3 · Finding the contact point by reflection"
@layer rings [visible=true]
@layer mirror [visible=false]
@layer blue [visible=false]
@layer green [visible=false]
@layer feet [visible=false]
@layer compare [visible=false]
@layer common [visible=false]
@view step_1 [layers=main,rings,-mirror,-blue,-green,-feet,-compare,-common] [ask="Each circle uses a reflection of A. Which third reflection could put the same point on both circles?"] [note="The pairs B,K and D,L are fixed by reflection across BD. This suggests reflecting A in BD to get T. To place T on the blue circle, compare the angles subtended by BK at E and T."]
@view step_2 [layers=main,rings,mirror,blue,-green,-feet,-compare,-common] [ask="Let T be the reflection in BD. How do BA = BE and the symmetry in BD show ∠BEK = ∠BTK?"] [note="Since K is on AE, the base angles of isosceles ABE give ∠BEK = ∠BAK. Reflection in BD gives ∠BAK = ∠BTK. Since E and T are on the same side of BD, this puts T on (BEK). Similarly DF = DA and L on AF give ∠DFL = ∠DAL = ∠DTL, placing T on (DFL)."]
@view step_3 [layers=main,-rings,mirror,blue,green,-feet,-compare,-common] [ask="T lies on both circles. Let H,J be the feet from A to BC,CD. Why do K,B,D,L occur in that order?"] [note="Obtuseness at B puts H beyond B on ray CB. Thus H is on the same side of BD as A. Since K is on AE and on BD, it lies beyond H from A. Therefore K and A are on opposite sides of BC. As D is on the same side as A, K lies beyond B on DB. The argument at D puts L beyond D on BD."]
@view step_4 [layers=main,-rings,mirror,-blue,-green,feet,-compare,-common] [ask="H and J lie beyond B and D. How can the circle with diameter AC turn ∠KAL into an angle at C?"] [note="The right angles AHC and AJC give cyclic AHCJ. Here H and J lie on rays CB and CD, with B,D between C and the two feet. The rays AH, AJ are AK, AL. Thus ∠KAL = ∠HAJ = 180° − ∠HCJ = 180° − ∠BCD. Reflection across BD now gives ∠KTL = ∠KAL."]
@view step_5 [layers=main,-rings,mirror,blue,green,-feet,compare,-common] [ask="Since ∠KTL = 180° − ∠BCD, what is ∠TKB + ∠TLD? How does the given equality at A and C help?"] [note="By the order along BD these are the two base angles of KTL. Their sum is 180° − ∠KTL = ∠BCD. The hypothesis changes this to ∠BAD, and reflection changes it again to ∠BTD. Thus the two angles needed for a common tangent add up to exactly the available angle."]
@view step_6 [layers=main,rings,-mirror,blue,green,-feet,-compare,common] [ask="Split ∠BTD into ∠TKB beside TB and ∠TLD beside TD. Why is this one line tangent to both circles?"] [note="The splitting ray lies across TB from K and across TD from L by the order K,B,D,L. By the converse tangent–chord theorem it is tangent at T to (TBK) using chord TB, and to (TDL) using chord TD. These circles are distinct since a circle cannot contain B,K,D on one line. Thus the two given circles are tangent at T."]
# Reflections across adjacent sides

A = (-4, 0)
C = (4, 0) [label_angle=0, label_dist=8]
B = (-0.4, 2.8)
θ = 35
D = intersect(rotate(ray(A, C), A, -θ), rotate(ray(C, A), C, θ+angle(B, A, C)-angle(B, C, A)))
q = polygon(A, B, C, D)
E = reflect(A, line(B, C))
F = reflect(A, line(C, D))
m = line(B, D) [color=gray]
K = intersect(segment(A, E), m)
L = intersect(segment(A, F), m)
T = reflect(A, m) [color=orange, layers=mirror,blue,green]
s_1 = segment(A, E) [color=blue]
s_2 = segment(A, F) [color=teal]
u = circumcircle(B, E, K) [color=blue, layers=rings]
v = circumcircle(D, F, L) [color=teal, layers=rings]

c_AT = segment(A, T) [color=gray, layers=mirror]
c_AK = segment(A, K) [color=gray, layers=mirror]
c_AL = segment(A, L) [color=gray, layers=mirror]

c_TB = segment(T, B) [color=blue, layers=blue]
c_TK = segment(T, K) [color=blue, layers=blue]
c_BE = segment(B, E) [color=blue, layers=blue]

c_TD = segment(T, D) [color=teal, layers=green]
c_TL = segment(T, L) [color=teal, layers=green]
c_DF = segment(D, F) [color=teal, layers=green]

H = foot(A, B, C) [color=blue, layers=feet]
J = foot(A, D, C) [color=teal, layers=feet]
hc = segment(H, C) [color=blue, layers=feet]
jc = segment(J, C) [color=teal, layers=feet]
dia = circle(midpoint(A, C), A) [color=orange, layers=feet]
r_AHC = mark_right(A, H, C) [color=orange, layers=feet]
r_AJC = mark_right(A, J, C) [color=orange, layers=feet]

m_TKB = mark_angle(T, K, B) [color=orange, layers=compare]
m_TLD = mark_angle(T, L, D) [color=orange, layers=compare]
m_BTD = mark_angle(B, T, D) [color=purple, layers=compare]

contact = tangent(T, u) [color=orange, layers=common]
