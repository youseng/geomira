@version 2
@writeup "## EGMO 2021 P3\n\nLet $ABC$ be a triangle with an obtuse angle at $A$. Let $E$ and $F$ be the intersections of the external bisector of angle $A$ with the altitudes of $ABC$ through $B$ and $C$ respectively. Let $M$ and $N$ be the points on the segments $EC$ and $FB$ respectively such that $\\angle EMA=\\angle BCA$ and $\\angle ANF=\\angle ABC$. Prove that the points $E, F, N, M$ lie on a circle.\n"
@title "EGMO 2021 P3 · One chord and a difference of cotangents"
@layer split [visible=false]
@layer feet [visible=false]
@layer side [visible=false]
@layer nested [visible=false]
@layer goal [visible=false]
@view step_1 [layers=main,-split,-feet,-side,-nested,-goal] [ask="Both M and N look at EF from the same side. Which angle at M could be independent of the side lengths?"] [note="Try to obtain ∠EMF = ∠BAC. Swapping B and C would then give the same angle at N, as the conditions are symmetric. The smaller given angle ∠EMA is nested inside EMF. Because E,A,F are collinear, cotangents will compare the two angles using a common projection."]
@view step_2 [layers=main,split,-feet,-side,-nested,-goal] [ask="Put b = AB, c = AC and t = (180° − ∠BAC)/2. Why do AE and AF equal b and c times the same positive number?"] [note="The external bisector gives ∠EAB = ∠FAC = t. Project B and E onto the oriented AC line from A. Their projections agree by BE ⟂ AC, so −b cos 2t = −AE cos t. Hence AE = b k and AF = c k by symmetry, where k = cos 2t/cos t is positive since t < 45°."]
@view step_3 [layers=main,split,feet,-side,-nested,-goal] [ask="Write φ = ∠FEC. Why does projecting EC onto EF give c cot φ = c cot t + 2b cot 2t?"] [note="The run and drop from E to C are bk + c cos t and c sin t. Hence c cot φ = c cot t + bk/sin t. Since k/sin t = 2 cot 2t, this is the stated identity. We also need the cotangent of the angle at C."]
@view step_4 [layers=main,split,-feet,side,-nested,-goal] [ask="The angle at A is 180° − 2t. How can projecting CB along CA give b cot ∠BCA?"] [note="The component from C toward A equals c + b cos 2t. The perpendicular distance of B from AC is b sin 2t. Thus b cot ∠BCA = c/sin 2t + b cot 2t. Next connect this to the angle at M using the given equality."]
@view step_5 [layers=main,-split,-feet,-side,nested,-goal] [ask="For X = A or F, why does EX cot ∠EMX = EM/sin φ − EX cot φ?"] [note="Project X onto the line EM. The component of MX along ME is EM − EX cos φ and the perpendicular component has magnitude EX sin φ. Their ratio is the cotangent, including its sign. Subtract the two formulas to eliminate the unknown EM."]
@view step_6 [layers=main,split,-feet,-side,nested,-goal] [ask="Subtraction gives (b+c) cot ∠EMF = b cot ∠BCA − c cot φ. What does cot t = 1/sin 2t + cot 2t cancel?"] [note="Insert b cot ∠BCA = c/sin 2t + b cot 2t and c cot φ = c cot t + 2b cot 2t. The result is −(b+c) cot 2t. Since cotangent is one-to-one between 0° and 180°, ∠EMF = 180° − 2t = ∠BAC."]
@view step_7 [layers=main,-split,-feet,-side,-nested,goal] [ask="We have ∠EMF = ∠BAC. What happens on exchanging the two sides at A, and why is the side of EF important?"] [note="Interchanging B,C and E,F takes M to the role of N, with ∠FNA = ∠ABC as required. Thus ∠FNE = ∠BAC too. M and N are on the same side of EF as B and C, so the equal angles place them on the same arc through E and F."]
# An external bisector and the two altitudes

A = (-1.1, 2)
B = (-4, 0)
C = (4, 0)
abc = polygon(A, B, C)
a = ext_bisector(B, A, C) [color=gray]
E = intersect(a, perp(B, line(A, C))) [label_angle=25, label_dist=11]
F = intersect(a, perp(C, line(A, B))) [label_angle=270, label_dist=12]
h = line(E, B) [color=teal]
k = line(F, C) [color=teal]
u = segment(E, C) [color=blue]
v = segment(F, B) [color=blue]
M = intersect(u, rotate(parallel(A, line(E, C)), A, -angle(B, C, A))) [label_angle=270]
N = intersect(v, rotate(parallel(A, line(F, B)), A, angle(A, B, C)))
s = segment(M, A) [color=purple]
t = segment(N, A) [color=purple]

c_EA = segment(E, A) [color=orange, layers=split]
c_AF = segment(A, F) [color=orange, layers=split]
m_EAB = mark_angle(E, A, B) [color=orange, layers=split]
m_FAC = mark_angle(F, A, C) [color=orange, layers=split]

J = foot(C, E, F) [color=teal, layers=feet]
c_CJ = segment(C, J) [color=teal, layers=feet]
c_EJ = segment(E, J) [color=teal, layers=feet]
r_CJE = mark_right(C, J, E) [color=teal, layers=feet]

K = foot(B, A, C) [color=teal, layers=side]
c_BK = segment(B, K) [color=teal, layers=side]
c_CK = segment(C, K) [color=teal, layers=side]
r_BKC = mark_right(B, K, C) [color=teal, layers=side]

f_MA = segment(M, A) [color=orange, layers=nested]
f_MF = segment(M, F) [color=orange, layers=nested]
f_ME = segment(M, E) [color=orange, layers=nested]
split_EMA = mark_angle(E, M, A) [color=blue, layers=nested]
split_AMF = mark_angle(A, M, F) [color=blue, layers=nested]

through = circumcircle(E, F, M) [color=teal, layers=goal]
end_MF = segment(M, F) [color=orange, layers=goal]
end_NE = segment(N, E) [color=orange, layers=goal]
