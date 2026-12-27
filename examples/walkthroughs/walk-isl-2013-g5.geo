@version 2
@writeup "## ISL 2013 G5\n\nLet $ABCDEF$ be a convex hexagon with $AB=DE$, $BC=EF$, $CD=FA$, and $\\angle A-\\angle D=\\angle C-\\angle F=\\angle E-\\angle B$.\n\nProve that the diagonals $AD,BE$, and $CF$ are concurrent.\n"
@title "ISL 2013 G5 · Closing two sums of side vectors"
@layer first [visible=false]
@layer second [visible=false]
@layer labels [visible=false]
@layer pieces [visible=false]
@layer links [visible=false]
@layer middle [visible=false]
@layer center [visible=false]
@view start [layers=main,-first,-second,-labels,-pieces,-links,-middle,-center] [ask="Call the common angle difference Δ. How much do we turn from vector AB to vector DE going counterclockwise around the hexagon?"] [note="We may orient the hexagon counterclockwise. Subtract the sum B + C + D from E + F + A. The given differences yield Δ − Δ + Δ = Δ, and the two sums total 720°. So B + C + D = 360° − Δ/2. Adding the three exterior turns gives 180° + Δ/2."]
@view rotation [layers=main,first,-second,-labels,-pieces,-links,-middle,-center] [ask="AB turns to DE by 180° + Δ/2. Which other vectors are exchanged by that same rotation ρ?"] [note="Moving the argument around by two vertices preserves all three conditions. Thus ρ also sends CD to FA and EF to BC, including lengths by the equal sides. Here we use two-letter names for directed vectors."]
@view closure [layers=main,first,second,-labels,-pieces,-links,-middle,-center] [ask="Let v = AB + CD + EF. Why is v + ρ(v) zero? What if Δ is zero?"] [note="The sum uses all six side vectors once and the polygon closes. If Δ = 0 the rotation is a half-turn, so DE = −AB and EF = −BC. Equivalently A + D = B + E = C + F in position vectors, giving a common midpoint. Otherwise no nonzero vector can be rotated to its negative."]
@view pieces [layers=main,-first,-second,labels,pieces,-links,-middle,-center] [ask="Now Δ ≠ 0, so AB + CD + EF = DE + FA + BC = 0. Complete parallelograms CDEP, EFAQ, ABCR. Why is CP = CR in length?"] [note="Their sides give CP equal to DE and CR equal to AB in length. The given equality makes C equidistant from P and R. Also P and R are different, since otherwise the vectors DE and BA would coincide and ρ would be a half-turn. The same reasoning keeps all three new points distinct."]
@view opposite [layers=main,-first,-second,labels,pieces,links,-middle,-center] [ask="To put F on the same perpendicular bisector, express vectors FP and FR as sums of two side vectors. Which sums collapse?"] [note="We have FP = FC + CP = −EF − DE − CD + DE = −EF − CD = AB. Also FR = FA + AR = FA + BC = −DE. Thus FP and FR have equal lengths. Both C and F lie on the perpendicular bisector of PR."]
@view cycle [layers=main,-first,-second,labels,pieces,-links,middle,-center] [ask="CF bisects PR perpendicularly. Which perpendicular bisectors are AD and BE? Why do P,Q,R form a triangle?"] [note="Cycling the construction by two vertices gives AD perpendicular to QR at its midpoint and BE perpendicular to PQ at its midpoint. If P,Q,R were collinear the three bisectors would be parallel, impossible because the hexagon is convex and its long diagonals cross."]
@view finish [layers=main,-first,-second,labels,-pieces,-links,middle,center] [ask="The three diagonals meet at the circumcenter of PQR. Why did the case Δ = 0 require its own argument?"] [note="When Δ vanishes, DE = BA and the two points P and R coincide. The cyclic versions show P = Q = R. Their circumcircle then disappears, although the common midpoint of the three diagonals is still well defined."]
# Opposite sides and alternating angle differences

A = (-4, -2)
B = (1, -2)
F = (-5, 2)
# Use the pictured convex branch for the guided steps. At zero the main diagonals still meet.
θ = param(-90, 90, 20)
U = rotate(B, A, θ) [hidden]
V = rotate(F, A, -θ) [hidden]
C = translate(translate(B, A, U), A, F)
D = translate(C, A, V)
E = translate(D, U, A)
q = polygon(A, B, C, D, E, F)
s_1 = segment(A, D) [color=blue, layers=middle]
s_2 = segment(B, E) [color=teal, layers=middle]
s_3 = segment(C, F) [color=purple, layers=middle]

ab = segment(A, B) [color=orange, width=2, layers=first]
cd = segment(C, D) [color=orange, width=2, layers=first]
ef = segment(E, F) [color=orange, width=2, layers=first]

de = segment(D, E) [color=purple, width=2, layers=second]
fa = segment(F, A) [color=purple, width=2, layers=second]
bc = segment(B, C) [color=purple, width=2, layers=second]

P = translate(C, D, E) [layers=labels]
Q = translate(E, F, A) [layers=labels]
R = translate(A, B, C) [layers=labels]

cp = segment(C, P) [color=orange, layers=pieces]
ep = segment(E, P) [color=orange, layers=pieces]
eq = segment(E, Q) [color=orange, layers=pieces]
aq = segment(A, Q) [color=orange, layers=pieces]
ar = segment(A, R) [color=orange, layers=pieces]
cr = segment(C, R) [color=orange, layers=pieces]

fp = segment(F, P) [color=teal, layers=links]
fr = segment(F, R) [color=teal, layers=links]
pr = segment(P, R) [color=purple, layers=links]

tri = polygon(P, Q, R) [color=orange, layers=middle]

O = circumcenter(P, Q, R) [color=orange, label_angle=287, label_dist=9, layers=center]
ring = circle(O, P) [color=orange, dash=dashed, layers=center]
