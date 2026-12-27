@version 2
@writeup "## ISL 2009 G2\n\nLet $ABC$ be a triangle with circumcenter $O$. The points $P$ and $Q$ are interior points of the sides $CA$ and $AB$, respectively. The circle $k$ passes through the midpoints of the segments $BP$, $CQ$, and $PQ$.\n\nProve that if the line $PQ$ is tangent to circle $k$ then $OP=OQ$.\n"
@title "ISL 2009 G2 · A tangent and two midpoint ratios"
@layer sides [visible=false]
@layer links [visible=false]
@layer short [visible=false]
@layer outer [visible=false]
@layer result [visible=false]
@view start [layers=main,-sides,-links,-short,-outer,-result] [ask="The tangent meets the little circle at M. Which parallel lines can we draw by joining M to the other midpoints?"] [note="In triangle BPQ the midpoints of BP and PQ give MX ∥ AB and MX = QB/2. Likewise in CPQ we have MY ∥ AC and MY = PC/2. Their angle at M is therefore the angle at A of triangle APQ."]
@view chords [layers=main,sides,-links,-short,-outer,-result] [ask="MX ∥ AB and MY ∥ AC. With directed angles modulo 180°, which angle of APQ equals ∠YMP?"] [note="Line MY follows AP and MP follows QP. Reversing both directions gives ∠YMP = ∠APQ. Now ∠YMP is the angle between chord MY and the tangent at M, so we can read it on the little circle."]
@view similar [layers=main,sides,links,-short,-outer,-result] [ask="The tangent gives ∠APQ = ∠YMP = ∠YXM. How does the other chord give a second angle equality?"] [note="Similarly ∠AQP = ∠XMQ = ∠XYM. The directed angle order reverses, so triangles APQ and MXY are oppositely similar with A ↔ M, P ↔ X and Q ↔ Y."]
@view product [layers=main,sides,links,short,-outer,-result] [ask="Similarity gives AP/AQ = MX/MY. Use the midpoint lengths to turn this into a product identity."] [note="Substitute MX = QB/2 and MY = PC/2. It follows that AP/AQ = QB/PC, or AP·PC = AQ·QB. These products are familiar from chords through interior points. Which circle uses the endpoints A,B,C?"]
@view power [layers=main,-sides,-links,short,outer,-result] [ask="AP·PC = AQ·QB. How do these equal powers in the circumcircle give OP = OQ?"] [note="If the circumradius is R, the two products equal R² − OP² and R² − OQ², respectively. Both points are interior to the circle. Equality of the products therefore implies OP = OQ."]
@view check [layers=main,-sides,-links,-short,outer,result] [ask="OP = OQ. Can you work back to the tangency of PQ? Why does the midpoint ratio give enough information?"] [note="Equal powers recover AP/AQ = MX/MY. The included angles agree since MX and MY point along AB and AC, so side–angle–side similarity restores ∠APQ = ∠YXM. As ∠APQ = ∠YMP, the converse tangent–chord theorem gives the desired tangency at M."]
# The opposite diameter endpoint V sets the tangent circle through M.
# Slide the other two midpoints around it. Keep A–P–C and A–Q–B in order.
P = (87/28, 15/14)
Q = (-51/28, 61/14)
M = midpoint(P, Q)
V = on(perp_bisector(P, Q), 305/736) [color=gray, label_angle=180, label_dist=12]
k = diameter_circle(M, V) [color=blue, label="k"]
X = on(k, 1, -8) [label_angle=0, label_dist=9]
Y = on(k, 27, -8)
B = reflect(P, X)
C = reflect(Q, Y)
A = intersect(line(B, Q), line(C, P))
abc = polygon(A, B, C)
O = circumcenter(A, B, C)
s_1 = segment(B, P) [color=gray, dash=dashed]
s_2 = segment(C, Q) [color=gray, dash=dashed]

l = line(P, Q) [color=teal]
s_3 = segment(O, P) [color=purple, layers=result]
s_4 = segment(O, Q) [color=purple, layers=result]

mk = segment(M, X) [color=orange, width=2, layers=sides]
ml = segment(M, Y) [color=orange, width=2, layers=sides]

kl = segment(X, Y) [color=orange, width=2, layers=links]

pc = segment(P, C) [color=purple, width=2, layers=short]
qb = segment(Q, B) [color=purple, width=2, layers=short]

outer = circle(O, A) [color=purple, dash=dashed, layers=outer]
