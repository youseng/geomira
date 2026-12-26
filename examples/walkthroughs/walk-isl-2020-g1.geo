@version 2
@writeup "## ISL 2020 G1\n\nLet $ABC$ be an isosceles triangle with $BC=CA$, and let $D$ be a point inside side $AB$ such that $AD<DB$. Let $P$ and $Q$ be two points inside sides $BC$ and $CA$, respectively, such that $\\angle DPB=\\angle DQA=90^\\circ$. Let the perpendicular bisector of $PQ$ meet line segment $CQ$ at $E$, and let the circumcircles of triangles $ABC$ and $CPQ$ meet again at point $F$, different from $C$. Suppose that $P,E,F$ are collinear.\n\nProve that $\\angle ACB=90^\\circ$.\n"
@title "ISL 2020 G1 · A reflection across a chord bisector"
@layer diameter [visible=false]
@layer reflect [visible=false]
@layer mid [visible=false]
@layer equal [visible=false]
@layer end [visible=false]
@view step_1 [layers=main,-diameter,-reflect,-mid,-equal,-end] [ask="The right angles give more than two feet. Which segment is a diameter of the circle through C, P and Q?"] [note="The angles CPD and CQD are right since P and Q are on BC and CA. Thus C, P, D and Q lie on the circle with diameter CD. This is the given circle CPQ, so F is on it too. Its symmetry will turn the collinearity condition into information about the larger circle."]
@view step_2 [layers=main,diameter,-reflect,-mid,-equal,-end] [ask="CD is a diameter. Reflection across the perpendicular bisector of PQ fixes E and swaps P,Q. Where does it send C?"] [note="The reflection preserves the teal circle because its center lies on the perpendicular bisector of chord PQ. It sends line EQ to EP, so it sends the second intersection C of EQ with that circle to the second intersection F of EP with it. Here the hypothesis that E,P,F are collinear is essential."]
@view step_3 [layers=main,-diameter,reflect,-mid,-equal,-end] [ask="C and F are mirror images. Why does the bisector of PQ now contain the center of the blue circle?"] [note="The mirror is also the perpendicular bisector of CF. The center of the circumcircle of ABC is equidistant from C and F, so it lies on that mirror. To show AB is a diameter, seek a second line through both this center and the midpoint of AB."]
@view step_4 [layers=main,diameter,-reflect,mid,-equal,-end] [ask="Let M be the midpoint of AB. Why does M lie on the teal circle, and which angles at C are equal?"] [note="By CA = CB the median CM is the perpendicular bisector of AB and the angle bisector at C. In particular CMD is a right angle, so M lies on the circle with diameter CD. Equal inscribed angles PCM and MCQ cut off equal chords PM and MQ."]
@view step_5 [layers=main,-diameter,-reflect,mid,equal,-end] [ask="MP = MQ puts M on the mirror. Why are CM and the mirror distinct lines, and where do they meet?"] [note="If C lay on the mirror then CP = CQ. The right triangles CPD and CQD would be congruent by hypotenuse and leg, so CD would bisect angle C. This would give D = M, contrary to AD < DB. Thus the two lines meet only at M. The blue circle’s center lies on both of them."]
@view step_6 [layers=main,-diameter,-reflect,mid,-equal,end] [ask="M is the center of the blue circle. What is ∠ACB? Which reflection step could you reverse to recover collinearity?"] [note="Since AB passes through the center, it is a diameter and ∠ACB = 90°. Conversely, if this angle were given, the mirror through M would preserve both circles. It would swap their common points C,F since C is off the mirror, and hence send EQ to EP through F."]

A = (-4, 0)
B = (4, 0)
C = (0, 4)
abc = polygon(A, B, C)
base = segment(A, B)
D = on(base, 1/4)
P = foot(D, B, C)
Q = foot(D, C, A)
s_1 = segment(D, P) [color=teal]
s_2 = segment(D, Q) [color=teal]
s_3 = segment(P, Q) [color=gray]
m = perp_bisector(P, Q) [color=gray]
E = intersect(m, segment(C, Q))
u = circumcircle(A, B, C) [color=blue]
v = circumcircle(C, P, Q) [color=teal]
F = intersect(u, v, other(C))
z = line(P, F) [color=purple]

c_CD = segment(C, D) [color=orange, layers=diameter]
r_CPD = mark_right(C, P, D) [color=teal, layers=diameter]
r_CQD = mark_right(C, Q, D) [color=teal, layers=diameter]

c_CF = segment(C, F) [color=orange, layers=reflect]
c_EP = segment(E, P) [color=purple, layers=reflect]
c_EQ = segment(E, Q) [color=purple, layers=reflect]

M = midpoint(A, B) [color=orange, layers=mid]
cm = segment(C, M) [color=orange, layers=mid]
r_CMD = mark_right(C, M, D) [color=orange, layers=mid]

c_MP = segment(M, P) [color=teal, layers=equal]
c_MQ = segment(M, Q) [color=teal, layers=equal]
m_PCM = mark_angle(P, C, M) [color=orange, layers=equal]
m_MCQ = mark_angle(M, C, Q) [color=orange, layers=equal]

c_MA = segment(M, A) [color=orange, layers=end]
c_MB = segment(M, B) [color=orange, layers=end]
r_ACB = mark_right(A, C, B) [color=purple, layers=end]
