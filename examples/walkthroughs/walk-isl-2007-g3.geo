@version 2
@writeup "## ISL 2007 G3\n\nThe diagonals of a trapezoid $ABCD$ intersect at point $P$. Point $Q$ lies between the parallel lines $BC$ and $AD$ such that $\\angle AQD=\\angle CQB$, and line $CD$ separates points $P$ and $Q$.\n\nProve that $\\angle BQP=\\angle DAQ$.\n"
@title "ISL 2007 G3 · Moving the exterior point across the diagonals"
@layer bases [visible=false]
@layer image [visible=false]
@layer disk [visible=false]
@layer chord [visible=false]
@view similar [layers=main,-bases,-image,-disk,-chord] [ask="The bases AD and BC are parallel. Which homothety about P takes the two endpoints of BC to the endpoints of AD?"] [note="The opposite triangles PBC and PDA are similar by the parallel bases. The homothety of factor −AD/BC sends B to D and C to A. The minus sign accounts for the opposite rays through P."]
@view image [layers=main,bases,-image,-disk,-chord] [ask="Use the scale −AD/BC about P, sending B,C,Q to D,A,Q′. Which angle at Q′ equals ∠CQB, and which side of AD contains Q′?"] [note="The image angle is ∠AQ′D. Since Q and P are on the same side of BC, their images Q′ and P are on the same side of AD. Thus Q and Q′ are both on the side of AD containing P."]
@view circleTest [layers=main,bases,image,-disk,-chord] [ask="We have ∠AQ′D = ∠CQB = ∠AQD, with Q and Q′ on the same side of AD. Which circle contains both?"] [note="The equal angles on the same chord AD put A, D, Q and Q′ on one circle. To use chord DQ with ordinary angles, check that A and Q′ are on the same side of DQ."]
@view order [layers=main,-bases,image,disk,-chord] [ask="A, D, Q, Q′ are cyclic. Since CD separates P and Q, which side of BD contains Q, and which side contains Q′?"] [note="At the height of Q the diagonal BD lies inside the trapezoid, before side CD when moving away from AB. Thus Q is on the C side of BD. The negative homothety sends it to the A side. Orient the figure with AD above BC. Below AD, ray DQ′ lies between DA and DB, while DQ lies past DB. Hence A and Q′ are on the same side of DQ."]
@view chord [layers=main,-bases,image,disk,chord] [ask="A and Q′ lie on the same side of DQ. Hence ∠DAQ = ∠DQ′Q. Why can we replace Q in the last angle with P?"] [note="P lies between Q′ and Q because the scale is negative, so Q′Q and Q′P are the same ray. We get ∠DAQ = ∠DQ′P."]
@view return [layers=main,-bases,image,-disk,chord] [ask="∠DAQ = ∠DQ′P. Which angle is carried to ∠DQ′P by the original homothety?"] [note="The images of B, Q, P are D, Q′, P. Both sides of the angle turn through 180°, preserving its ordinary measure. Thus ∠BQP = ∠DQ′P = ∠DAQ."]
# An exterior point between the parallel sides

A = (-3, 4)
B = (-4, 0)
C = (2, 0)
Q = (24/5, 7/5)
D = intersect(parallel(A, line(B, C)), rotate(line(Q, A), Q, -angle(C, Q, B)))
q = polygon(A, B, C, D)
P = intersect(line(A, C), line(B, D))
s_1 = segment(A, C) [color=gray]
s_2 = segment(B, D) [color=gray]

s_3 = segment(Q, A) [color=teal]
s_4 = segment(Q, D) [color=teal]
s_5 = segment(Q, B) [color=teal]
s_6 = segment(Q, C) [color=teal]
s_7 = segment(Q, P) [color=purple]

pbc = polygon(P, B, C) [color=blue, layers=bases]
pda = polygon(P, D, A) [color=orange, layers=bases]

Q_1 = divide(P, Q, -dist(A, D)/dist(B, C)) [label="Q′", layers=image]
qa = segment(Q_1, A) [color=orange, layers=image]
qd = segment(Q_1, D) [color=orange, layers=image]
qp = segment(Q_1, P) [color=purple, layers=image]

g = circumcircle(A, D, Q) [color=orange, layers=disk]

dq = segment(D, Q) [color=blue, layers=chord]
bq = segment(B, Q) [color=blue, layers=chord]
