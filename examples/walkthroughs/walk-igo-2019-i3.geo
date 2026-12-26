@version 2
@writeup "## IGO 2019 Intermediate P3\n\nThree circles $\\omega_1$, $\\omega_2$ and $\\omega_3$ pass through one common point, say $P$. The tangent line to $\\omega_1$ at $P$ intersects $\\omega_2$ and $\\omega_3$ for the second time at points $P_{1,2}$ and $P_{1,3}$, respectively. Points $P_{2,1}$, $P_{2,3}$, $P_{3,1}$ and $P_{3,2}$ are similarly defined. Prove that the perpendicular bisector of segments $P_{1,2}P_{1,3}$, $P_{2,1}P_{2,3}$ and $P_{3,1}P_{3,2}$ are concurrent.\n"
@title "IGO 2019 Intermediate P3 · Collapse a chord to its projected centre"
@layer centres [visible=false]
@layer foot [visible=false]
@layer mid [visible=false]
@layer radius [visible=false]
@layer first [visible=false]
@layer sum [visible=false]
@layer last [visible=false]
@view start [layers=main,-centres,-foot,-mid,-radius,-first,-sum,-last] [ask="Keep the first tangent in mind. If P is the origin and t a unit vector along it, where is the midpoint of PP₁₂?"] [note="Drop the perpendicular from O₂ to the tangent. This bisects the chord PP₁₂ of the second circle. The sign of a projection lets both orders of endpoints use the same calculation."]
@view foot [layers=main,centres,foot,-mid,-radius,-first,-sum,-last] [ask="Write oᵢ for vector POᵢ. What is the signed coordinate of the far endpoint P₁₂ along t?"] [note="The projected centre has coordinate o₂·t, half the chord measured from P. The far endpoint has coordinate 2o₂·t. The analogous endpoint on the third circle has coordinate 2o₃·t."]
@view mid [layers=main,centres,-foot,mid,-radius,first,-sum,-last] [ask="At what signed coordinate does the perpendicular bisector of P₁₂P₁₃ cross this tangent?"] [note="Average the two endpoint coordinates to obtain (o₂+o₃)·t. A point with position vector r lies on this bisector precisely if r·t equals that average."]
@view missing [layers=main,centres,-foot,mid,radius,first,-sum,-last] [ask="Which vector can we add to o₂+o₃ without changing this projection? Why is this helpful?"] [note="The omitted vector o₁ is normal to the first tangent, so o₁·t = 0. Now the candidate r = o₁+o₂+o₃ is symmetric in all three circles."]
@view sum [layers=main,centres,-foot,-mid,radius,first,sum,-last] [ask="Construct R by adding all three radius vectors from P. What does the second tangent see?"] [note="The second tangent kills the o₂ component. Its projection of R is the average of those of P₂₁ and P₂₃. The third tangent works the same way with o₃."]
@view finish [layers=main,-centres,-foot,-mid,-radius,first,sum,last] [ask="Which part of the argument would fail if a pair of second intersections coincided?"] [note="Thus all three bisectors contain R. The projection identity needs no triangle of centres. If two endpoints coincide there is no unique perpendicular bisector of that pair, so assume the named segments and second intersections exist."]
# Tangents at a point common to three circles

# Show centres in Layers to change the circles independently.
P = (0, 0) [label_angle=70, label_dist=15]
O_1 = (0, 3) [layers=centres]
O_2 = (-3, -1) [layers=centres]
O_3 = (2, -2.8) [layers=centres]
ω_1 = circle(O_1, P) [color=blue, label="ω_1"]
ω_2 = circle(O_2, P) [color=teal, label="ω_2", label_angle=120, label_dist=31]
ω_3 = circle(O_3, P) [color=purple, label="ω_3", label_angle=205, label_dist=7]
t_1 = tangent(P, ω_1) [color=blue, dash=dashed]
t_2 = tangent(P, ω_2) [color=teal, dash=dashed]
t_3 = tangent(P, ω_3) [color=purple, dash=dashed]
P_12 = intersect(t_1, ω_2, other(P)) [label="P_{1,2}"]
P_13 = intersect(t_1, ω_3, other(P)) [label="P_{1,3}"]
P_21 = intersect(t_2, ω_1, other(P)) [label="P_{2,1}", label_angle=150]
P_23 = intersect(t_2, ω_3, other(P)) [label="P_{2,3}"]
P_31 = intersect(t_3, ω_1, other(P)) [label="P_{3,1}"]
P_32 = intersect(t_3, ω_2, other(P)) [label="P_{3,2}", label_angle=270, label_dist=11]
u = perp_bisector(P_12, P_13) [layers=first]
v = perp_bisector(P_21, P_23) [layers=last]
w = perp_bisector(P_31, P_32) [layers=last]

F = midpoint(P, P_12) [color=orange, layers=foot]
drop = segment(O_2, F) [color=orange, layers=foot]

M = midpoint(P_12, P_13) [color=orange, layers=mid]

rad = segment(P, O_1) [color=orange, width=2, layers=radius]

R = translate(translate(O_1, P, O_2), P, O_3) [color=orange, layers=sum]
pr = segment(P, R) [color=orange, width=2, layers=sum]

claim on(R, u)
claim on(R, v)
claim on(R, w)
