@version 2
@writeup "## IGO 2015 Intermediate P1\n\nIn the figure below, the points $P, A, B$ lie on a circle. The point $Q$ lies inside the circle such that $\\angle PAQ = 90^\\circ$ and $PQ = BQ$. Prove that the value of $\\angle AQB - \\angle PQA$ is equal to the arc $AB$.\n"
@title "IGO 2015 Intermediate P1 · Find a second centre for the angle"
@layer chord [visible=false]
@layer ring [visible=false]
@layer mirror [visible=false]
@layer sector [visible=false]
@layer arcend [visible=false]
@view start [layers=main,-chord,-ring,-mirror,-sector,-arcend] [ask="Which inscribed angle would measure half the arc AB that avoids P? What new circle can use PQ=BQ?"] [note="Join PB. The arc has measure 2∠APB. A circle centred at Q through P and B turns angles at Q into central angles. Try to put a third point of that circle on the ray PA."]
@view chord [layers=main,chord,ring,-mirror,-sector,-arcend] [ask="The new circle cuts ray PA a second time at R. What does the perpendicular QA tell us about PR?"] [note="The perpendicular from the centre of a circle to a chord bisects it. Hence A is the midpoint of PR. Triangles QAP and QAR are congruent and ∠AQR=∠PQA."]
@view reflect [layers=main,chord,ring,mirror,-sector,-arcend] [ask="In the pictured order, QR lies inside ∠AQB. What single angle is left after subtracting ∠PQA?"] [note="In the figure B and R lie opposite P across QA, and B is on the Q side of the chord line PR. Thus B is outside the minor arc PR through the direction QA. The turn from QA to QB passes QR. Replacing ∠PQA by ∠AQR leaves ∠RQB."]
@view central [layers=main,chord,ring,mirror,sector,-arcend] [ask="Which angle at P intercepts the arc RB of the new circle? Why can we name it using A instead?"] [note="∠RQB subtends the arc RB away from P, so ∠RQB=2∠RPB. The order P,A,R puts R and A on the same ray from P. Thus ∠RPB=∠APB."]
@view returning [layers=main,chord,ring,mirror,-sector,arcend] [ask="Twice ∠APB measures arc AB on the original circle. Why was it important to keep track of the rays at Q?"] [note="Together the two circle theorems give ∠AQB−∠PQA=2∠APB, the required arc measure. The problem specifies the configuration by its picture. If QR were outside the smaller angle AQB, subtracting the two ordinary angles would no longer automatically give ∠RQB."]
# A right angle and two equal segments inside a circle

O = (0, 0) [hidden]
ω = circle(O, 5) [color=blue]
P = on(ω, 187)
A = on(ω, 162) [label_angle=25, label_dist=16]
B = on(ω, 71)
Q = intersect(perp(A, line(P, A)), perp_bisector(P, B))
s_1 = segment(P, A)
s_2 = segment(A, Q)
s_3 = segment(P, Q) [color=teal]
s_4 = segment(B, Q) [color=teal]
r = mark_right(P, A, Q)
t = mark_segment(P, Q)
u = mark_segment(B, Q)

pb = segment(P, B) [color=orange, layers=chord]

u_1 = circle(Q, P) [color=purple, layers=ring]
R = reflect(P, A) [layers=ring]
ar = segment(A, R) [color=orange, layers=ring]

qr = segment(Q, R) [color=teal, layers=mirror]
a_1 = mark_angle(P, Q, A) [color=orange, layers=mirror]
a_2 = mark_angle(A, Q, R) [color=orange, layers=mirror]

rb = arc(R, intersect(circle(Q, P), perp_bisector(R, B), opposite_side(P, line(R, B))), B) [color=purple, layers=sector]
cent = mark_angle(R, Q, B) [color=purple, layers=sector]

ab = arc(A, intersect(ω, perp_bisector(A, B), opposite_side(P, line(A, B))), B) [color=orange, layers=arcend]
ins = mark_angle(A, P, B) [color=orange, layers=arcend]

claim QR = QB
