@version 2
@writeup "## ISL 2015 G4\n\nLet $ABC$ be an acute triangle, and let $M$ be the midpoint of $AC$. A circle $\\omega$ passing through $B$ and $M$ meets the sides $AB$ and $BC$ again at $P$ and $Q$, respectively. Let $T$ be the point such that the quadrilateral $BPTQ$ is a parallelogram. Suppose that $T$ lies on the circumcircle of the triangle $ABC$.\n\nDetermine all possible values of $BT/BM$.\n"
@title "ISL 2015 G4 · Using one linear identity on both circles"
@layer general [visible=true]
@layer example [visible=false]
@layer cases [visible=false]
@layer large [visible=false]
@layer small [visible=false]
@layer both [visible=false]
@view origin [layers=main,general,-example,-cases,-large,-small,-both] [ask="The parallelogram gives T = P + Q if B is the origin. How can we use a circle through B to replace the square BT²?"] [note="For a circle through the origin with centre O, a point X on it satisfies |X − O|² = |O|², hence |X|² = 2O·X. The right side is linear, so it splits sums such as P + Q."]
@view outer [layers=main,general,-example,-cases,large,-small,-both] [ask="Let O be the centre of the large circle. Since BT² = 2O·P + 2O·Q, how can we evaluate 2O·P using A?"] [note="Both A and T lie on this circle. We have P = (BP/BA)A and 2O·A = BA². Thus 2O·P = BP · BA. Similarly 2O·Q = BQ · BC."]
@view inner [layers=main,general,-example,-cases,-large,small,-both] [ask="Now BT² = BP · BA + BQ · BC. For centre V of ω, use M = (A + C)/2. What is 2BM²?"] [note="The circle through B, M, P, Q gives 2BM² = 2V·A + 2V·C. This time A = (BA/BP)P and 2V·P = BP². So the first term is BA · BP, and the second is BC · BQ."]
@view value [layers=main,general,-example,-cases,-large,-small,both] [ask="The same products give BT² and 2BM². What ratio follows, and why do we still need an example?"] [note="The positive ratio is √2. We have only established necessity. We need one acute triangle in which the two circle conditions and the parallelogram can all be realised."]
@view construct [layers=main,-general,example,-cases,-large,-small,-both] [ask="With BA = BC as unit length, take cos ∠ABC = √2 − 1. If BP = BQ = 1/√2, where does T lie relative to M?"] [note="All angles are acute. Then T = (A + C)/√2 = √2 M, and BM² = (1 + cos ∠ABC)/2 = 1/√2. Let ω be the circle through B, P, Q. Test M and T using the same linear identities, which work in both directions."]
@view test [layers=main,-general,example,cases,-large,-small,-both] [ask="In this example T = √2 M and BM² = 1/√2. How do we check M ∈ ω and T on the large circle?"] [note="For V the centre of BPQ, 2V·M = (BP · BA + BQ · BC)/2 = 1/√2 = BM². For O the centre of ABC, 2O·T = BP · BA + BQ · BC = √2 = BT². Thus both memberships hold, so √2 really is the only possible answer."]
# A parallelogram with a vertex on the circumcircle

A = (-4, 0) [layers=general]
C = (4, 0) [layers=general]
B = (1, 6) [layers=general]
abc = polygon(A, B, C) [layers=general]
M = midpoint(A, C) [layers=general]
g = circumcircle(A, B, C) [color=gray, layers=general]
# The circle centre is placed numerically. Dragging may change the conditions.
# This drawing shows the general configuration.
V = (1.0534519906778694, 2.9077580015536886) [layers=general]
ω = circle(V, B) [color=blue, label="ω", layers=general]
P = intersect(line(A, B), ω, other(B)) [layers=general]
Q = intersect(line(B, C), ω, other(B)) [layers=general]
T = translate(P, B, Q) [layers=general]
q = polygon(B, P, T, Q) [color=teal, layers=general]
s_1 = segment(B, T) [color=purple, layers=general]
s_2 = segment(B, M) [color=purple, layers=general]

A_1 = (-6 * sqrt(sqrt(2)-1), 0) [label="A", layers=example]
B_1 = (0, 6) [label="B", layers=example]
C_1 = (6 * sqrt(sqrt(2)-1), 0) [label="C", layers=example]
g_1 = polygon(A_1, B_1, C_1) [layers=example]
M_1 = midpoint(A_1, C_1) [label="M", layers=example]
P_1 = on(segment(B_1, A_1), 1/sqrt(2)) [label="P", layers=example]
Q_1 = on(segment(B_1, C_1), 1/sqrt(2)) [label="Q", layers=example]
T_1 = translate(P_1, B_1, Q_1) [label="T", layers=example]
smallcase = polygon(B_1, P_1, T_1, Q_1) [color=teal, layers=example]
b_1 = segment(B_1, T_1) [color=purple, layers=example]

outercase = circumcircle(A_1, B_1, C_1) [color=gray, layers=cases]
innercase = circumcircle(B_1, P_1, Q_1) [color=blue, label="ω", layers=cases]
O_1 = center(outercase) [label="O", layers=cases]
V_1 = center(innercase) [label="V", layers=cases]

O = center(g) [layers=large]
ob = segment(O, B) [color=orange, layers=large]
ot = segment(O, T) [color=orange, layers=large]
oa = segment(O, A) [color=orange, layers=large]

vb = segment(V, B) [color=teal, layers=small]
vm = segment(V, M) [color=teal, layers=small]
vp = segment(V, P) [color=teal, layers=small]
vq = segment(V, Q) [color=teal, layers=small]

bp = segment(B, P) [color=orange, layers=both]
bq = segment(B, Q) [color=orange, layers=both]
am = mark_segment(A, M) [layers=both]
mc = mark_segment(M, C) [layers=both]
