@version 2
@writeup "## ISL 2008 G3\n\nLet $ABCD$ be a convex quadrilateral and let $P$ and $Q$ be points in $ABCD$ such that $PQDA$ and $QPBC$ are cyclic quadrilaterals. Suppose that there exists a point $E$ on the line segment $PQ$ such that $\\angle PAE=\\angle QDE$ and $\\angle PBE=\\angle QCE$.\n\nShow that the quadrilateral $ABCD$ is cyclic.\n"
@title "ISL 2008 G3 · A tangent line forces a common intersection"
@layer split [visible=false]
@layer tangent [visible=false]
@layer ruler [visible=false]
@layer extend [visible=false]
@layer result [visible=false]
@view step_1 [layers=main,-split,-tangent,-ruler,-extend,-result] [ask="Focus on PQDA. How does the angle at A turn into a sum of two angles in triangle QDE?"] [note="Since E lies on PQ, ∠EQD = ∠PQD. Cyclicity gives ∠PAD = 180° − ∠PQD = ∠QDE + ∠QED. The point E is interior to PQ, since either endpoint would make one of the prescribed equal angles zero and the other positive."]
@view step_2 [layers=main,split,-tangent,-ruler,-extend,-result] [ask="We have ∠PAD = ∠QDE + ∠QED. Subtract the given equal angles. What can we infer about PQ at E?"] [note="Since ∠PAE = ∠QDE, subtraction gives ∠EAD = ∠QED. By the converse tangent–chord theorem, line PQ is tangent at E to (EAD). Using the second cyclic quadrilateral and ∠PBE = ∠QCE gives the same tangency for (EBC)."]
@view step_3 [layers=main,-split,tangent,-ruler,-extend,-result] [ask="The new circles share a tangent at E. If AD meets PQ at X, which power equation must X satisfy?"] [note="Power in (EAD) gives XE² = XA·XD. Power in (PQDA) gives XA·XD = XP·XQ. Conversely a point X on PQ with XE² = XP·XQ has equal powers in these two circles and must lie on their radical axis AD. The same equation also places X on BC."]
@view step_4 [layers=main,-split,tangent,ruler,-extend,-result] [ask="Take signed coordinates P = 0, Q = 1 and E = e on PQ. When does the equation XE² = XP·XQ have a unique solution?"] [note="Writing X = x gives (x − e)² = x(x − 1), so (2e − 1)x = e². For e ≠ 1/2 there is one solution x = e²/(2e − 1). The previous power argument puts this point on both AD and BC."]
@view step_5 [layers=main,-split,-tangent,ruler,extend,-result] [ask="If E is off the midpoint, AD and BC meet at X on PQ. How does this finish the cyclicity argument?"] [note="By the two original circles, XA·XD = XP·XQ = XB·XC in directed lengths. Thus the secants XAD and XBC have the same power product. The converse secant theorem shows that A,B,C,D lie on the same circle."]
@view step_6 [layers=main,-split,tangent,-ruler,-extend,result] [ask="What changes when E is the midpoint of PQ? Why does the conclusion still follow?"] [note="When e = 1/2 the equation has no finite solution. Neither AD nor BC can then meet PQ, so both are parallel to it. In (PQDA), parallel chords AD and PQ have the same perpendicular bisector. Likewise BC has that same bisector. Thus ABCD is an isosceles trapezoid and is cyclic. The displayed circle illustrates the conclusion in the nonparallel case."]
# Two cyclic quadrilaterals sharing an interior segment

P = (-2, 0) [label_angle=55, label_dist=11]
Q = (2, 0) [label_angle=20, label_dist=11]
pq = segment(P, Q)
E = on(pq, 0.56) [label_angle=65, label_dist=11]
A = (-3, 4)
B = (-3.5, -3)
u = circumcircle(P, Q, A) [color=blue]
v = circumcircle(Q, P, B) [color=teal]
# The orders PQDA and QPBC put D on the arc through A and C on the arc through B.
D on arc(P, A, Q) such that angle QDE = angle PAE, closest to Q
C on arc(Q, B, P) such that angle QCE = angle PBE, closest to Q
q = polygon(A, B, C, D)
s_1 = segment(A, P) [color=gray]
s_2 = segment(D, Q) [color=gray]
s_3 = segment(B, P) [color=gray]
s_4 = segment(C, Q) [color=gray]
s_5 = segment(P, Q) [color=gray]
s_6 = segment(A, E) [color=purple]
s_7 = segment(D, E) [color=purple]
s_8 = segment(B, E) [color=purple]
s_9 = segment(C, E) [color=purple]

m_PAE = mark_angle(P, A, E) [color=orange, layers=split]
m_QDE = mark_angle(Q, D, E) [color=orange, layers=split]
m_QED = mark_angle(Q, E, D) [color=blue, layers=split]
m_EAD = mark_angle(E, A, D) [color=blue, layers=split]

upper = circumcircle(E, A, D) [color=orange, layers=tangent]
lower = circumcircle(E, B, C) [color=orange, layers=tangent]

axis = line(P, Q) [color=purple, layers=ruler]

X = intersect(line(A, D), line(P, Q)) [color=orange, layers=extend]
ax = segment(A, X) [color=blue, layers=extend]
bx = segment(B, X) [color=teal, layers=extend]

endCircle = circumcircle(A, B, C) [color=purple, layers=result]
