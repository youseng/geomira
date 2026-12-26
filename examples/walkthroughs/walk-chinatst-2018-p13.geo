@version 2
@writeup "## China TST 2018 P13\n\nLet $\\omega_1,\\omega_2$ be two non-intersecting circles, with circumcenters $O_1,O_2$ respectively, and radii $r_1,r_2$ respectively where $r_1 < r_2$. Let $AB,XY$ be the two internal common tangents of $\\omega_1,\\omega_2$, where $A,X$ lie on $\\omega_1$, $B,Y$ lie on $\\omega_2$. The circle with diameter $AB$ meets $\\omega_1,\\omega_2$ at $P$ and $Q$ respectively. If \n\n$$\\angle AO_1P+\\angle BO_2Q=180^{\\circ},$$\n\nfind the value of $\\frac{PX}{QY}$ (in terms of $r_1,r_2$).\n"
@title "China TST 2018 P13 · Two reflections for each chord"
@layer centres [visible=false]
@layer axis [visible=false]
@layer first [visible=false]
@layer second [visible=false]
@view step_1 [layers=main,-centres,-axis,-first,-second] [ask="Call the midpoint of AB point M and write R = AM. Which reflection takes A to P? Which takes B to Q?"] [note="M is the centre of the diameter circle. Both M and O₁ are equidistant from A and P, so O₁M is the mirror exchanging A,P. Likewise O₂M exchanges B,Q. These reflections halve the given central angles because the two right triangles at A and B make each half acute."]
@view step_2 [layers=main,centres,-axis,-first,-second] [ask="Write α = ∠AO₁M and β = ∠BO₂M. If α+β = 90°, what can we learn by multiplying their tangents?"] [note="The given sum is 2α+2β = 180°. The right triangles give tan α = R/r₁ and tan β = R/r₂. Their product is 1, so R² = r₁r₂. In particular MO₁² = r₁(r₁+r₂) and MO₂² = r₂(r₁+r₂)."]
@view step_3 [layers=main,centres,axis,-first,-second] [ask="Which mirror takes A to X? Compose this with the first reflection. How far does the radius O₁P turn?"] [note="The line O₁O₂ interchanges the two internal common tangents and hence their contacts A,X and B,Y. Reflect P across O₁M and then across O₁O₂ to reach X. These reflections rotate by twice the directed angle between the mirrors."]
@view step_4 [layers=main,centres,axis,first,-second] [ask="Let u = ∠MO₁O₂ and v = ∠MO₂O₁. Why is PX = 2r₁ sin u? What is the matching expression for QY?"] [note="A chord joining points separated by a turn of 2u has length 2r₁ sin u, even if that turn exceeds 180°. At O₂ the analogous reflections give QY = 2r₂ sin v."]
@view step_5 [layers=main,centres,axis,first,second] [ask="In triangle MO₁O₂, what replaces sin u / sin v? Can you now simplify the required ratio?"] [note="The sine rule gives sin u / sin v = MO₂/MO₁. Thus PX/QY = (r₁/r₂)√(r₂/r₁) = √(r₁/r₂). The supplementary-angle condition entered only when computing the two distances from M."]
@view step_6 [layers=main,-centres,axis,first,second] [ask="Why was r₁ < r₂ useful? What would happen for equal radii?"] [note="The intersection of O₁O₂ with AB divides it internally in the ratio r₁ to r₂. For unequal radii this is distinct from M, so the sine-rule triangle is nondegenerate. At equality the two mirrors at each centre coincide. Then P = X and Q = Y, giving an undefined quotient."]
# Two internal common tangents and a circle on a diameter
# Source: https://artofproblemsolving.com/community/c6h1615925p10102012
# Test 3, Day 1, Problem 1.

A = (-2, 0) [label_angle=270]
O_1 = (-3.3, 0.75) [color=blue]
t = param(1.2, 3.8, 2.8)
B = homothety(rotate(O_1, A, -90), A, 2*sqrt(t))
O_2 = homothety(translate(A, O_1, B), B, t) [color=teal]
ω_1 = circle(O_1, A) [color=blue, label="ω_1"]
ω_2 = circle(O_2, B) [color=teal, label="ω_2"]
X = reflect(A, line(O_1, O_2))
Y = reflect(B, line(O_1, O_2))
ab = segment(A, B)
xy = segment(X, Y)
u = diameter_circle(A, B) [color=purple]
P = intersect(u, ω_1, other(A)) [color=blue]
Q = intersect(u, ω_2, other(B)) [color=teal]
oa = segment(O_1, A) [color=blue, dash=dashed]
op = segment(O_1, P) [color=blue, dash=dashed]
ob = segment(O_2, B) [color=teal, dash=dashed]
oq = segment(O_2, Q) [color=teal, dash=dashed]
px = segment(P, X) [color=purple, width=2, layers=first]
qy = segment(Q, Y) [color=purple, width=2, layers=second]
m = mark_angle(A, O_1, P) [color=blue]
n = mark_angle(B, O_2, Q) [color=teal]

M = midpoint(A, B) [color=orange, layers=centres]
axis_O_1M = segment(O_1, M) [color=orange, layers=centres]
axis_O_2M = segment(O_2, M) [color=orange, layers=centres]
aR = mark_right(O_1, A, M) [color=orange, layers=centres]
bR = mark_right(O_2, B, M) [color=orange, layers=centres]

join_O_1O_2 = segment(O_1, O_2) [color=gray, dash=dashed, layers=axis]

left_O_1X = segment(O_1, X) [color=blue, layers=first]

right_O_2Y = segment(O_2, Y) [color=teal, layers=second]
