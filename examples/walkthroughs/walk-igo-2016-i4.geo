@version 2
@writeup "## IGO 2016 Intermediate P4\n\nLet $\\omega$ be the circumcircle of right-angled triangle $ABC$ ($\\angle A = 90^{\\circ}$). Tangent to $\\omega$ at point $A$ intersects the line $BC$ in point $P$. Suppose that $M$ is the midpoint of (the smaller) arc $AB$, and $PM$ intersects $\\omega$ for the second time in $Q$. Tangent to $\\omega$ at point $Q$ intersects $AC$ in $K$. Prove that $\\angle PKC = 90^{\\circ}$.\n"
@title "IGO 2016 Intermediate P4 · Exchange two secants by inversion"
@layer centre [visible=false]
@layer diameter [visible=false]
@layer mirror [visible=false]
@layer second [visible=false]
@layer target [visible=false]
@view start [layers=main,-centre,-diameter,-mirror,-second,-target] [ask="Two secants pass through P. Which three products or squares are equal by the power of P?"] [note="The tangent and the two secants give PA²=PB·PC=PM·PQ. Pair each U with U′ on ray PU so PU·PU′=PA². This inversion fixes A, swaps B and C, and swaps M and Q. These pairings suggest looking for the image of K."]
@view inverse [layers=main,centre,-diameter,-mirror,-second,-target] [ask="Inversion sends a line missing P to a circle through P. Knowing A stays fixed and C goes to B, where does AC go?"] [note="A line missing the centre inverts to a circle through it, so AC corresponds to the circle through P,A,B. The original circle ω maps to itself, since on any secant its two intersection distances from P multiply to PA²."]
@view diameter [layers=main,centre,diameter,-mirror,-second,-target] [ask="On circle PAB, where must J lie if the tangent at J is to be perpendicular to PJ? How can you construct J?"] [note="Take J diametrically opposite P. The right angles PAJ and PBJ put J on OA and on the tangent at B, respectively, with O the centre of ω. A circle with diameter PJ inverts to a line perpendicular to PJ. In particular the inverse of J is the foot from P to AC."]
@view mirror [layers=main,centre,diameter,mirror,-second,-target] [ask="Why does reflection across OM send P to J? What does that say about the centre of the circle through P,M,J?"] [note="M bisects the smaller arc AB, so reflection across OM exchanges A and B. It sends the tangent at A to the tangent at B and line OB to OA. Their intersection P therefore goes to J. Hence OM is the perpendicular bisector of PJ. The points P,M,J cannot be collinear, or PM would be tangent at M despite meeting ω again at Q."]
@view touch [layers=main,centre,diameter,mirror,second,-target] [ask="Both circles through M now have centres on OM. What is the image of circle PMJ under the same inversion?"] [note="The circles PMJ and ω are tangent at M. Circle PMJ goes to a line through Q, since it contains P and M maps to Q. That line meets ω only at Q, so it must be the tangent at Q. This uses the one-to-one pairing under inversion."]
@view identify [layers=main,-centre,diameter,-mirror,second,target] [ask="J lies on both auxiliary circles. Where is its inverse, and why is the angle there a right angle?"] [note="The inverse of J lies on AC and on the tangent at Q, so it is K. As P,J,K are collinear and AC is perpendicular to PJ, ∠PKC=90°. This works with K on the extension as in the drawing."]
@view verify [layers=main,-centre,diameter,-mirror,-second,target] [ask="Can you justify the circle-to-line rule directly using a right triangle with hypotenuse PJ?"] [note="For any point U other than P on the circle of diameter PJ, the projection of PU onto PJ has length PU²/PJ by the right triangle relation. Rescaling along PU by PA²/PU² gives the constant projection PA²/PJ for the inverse U′. Thus the images lie on the line perpendicular to PJ through the inverse of J. Reversing the relation gives every point of that line."]
# Two tangents and the midpoint of the smaller arc

B = (-4, 0)
C = (4, 0)
ω = diameter_circle(B, C) [color=blue, label="ω"]
A = on(ω, 124)
abc = polygon(A, B, C)
r = mark_right(B, A, C)
t = tangent(A, ω) [color=teal]
P = intersect(t, line(B, C))
s_1 = segment(P, B)
M = intersect(ω, perp_bisector(A, B), opposite_side(C, line(A, B))) [label_angle=135, label_dist=30]
Q = intersect(line(P, M), ω, other(M))
s_2 = segment(P, Q) [color=gray]
u = tangent(Q, ω) [color=teal]
K = intersect(u, line(A, C))
s_3 = segment(K, A)
s_4 = segment(P, K) [color=purple, layers=target]

O = midpoint(B, C) [layers=centre]
oa = segment(O, A) [color=orange, layers=centre]
om = segment(O, M) [color=orange, layers=centre]

J = intersect(line(midpoint(B, C), A), tangent(B, ω)) [layers=diameter]
pj = segment(P, J) [color=purple, layers=diameter]
jb = segment(J, B) [color=gray, dash=dashed, layers=diameter]
ja = segment(J, A) [color=gray, dash=dashed, layers=diameter]
ring = diameter_circle(P, J) [color=purple, layers=diameter]

axis = line(O, M) [color=orange, layers=mirror]
jm = segment(J, M) [color=orange, layers=mirror]

v = circumcircle(P, M, J) [color=orange, layers=second]

square = mark_right(P, K, C) [color=purple, layers=target]

claim ∠PKC = 90°
