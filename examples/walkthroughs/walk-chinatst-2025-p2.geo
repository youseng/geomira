@version 2
@writeup "## China TST 2025 P2\n\nLet $ABC$ be a triangle with orthocenter $H$, and let $D$ be the midpoint of $BC$. Let $P$ be an arbitrary point on the nine-point circle of $ABC$. The line through $P$ perpendicular to $AP$ meets $BC$ at $Q$. The line through $A$ perpendicular to $AQ$ meets $PQ$ at $X$. If $M$ is the midpoint of $AQ$, show that $HX\\perp DM$.\n"
@title "China TST 2025 P2 · Using the common chord through a foot"
@layer common [visible=false]
@layer centres [visible=false]
@layer turn [visible=false]
@layer target [visible=false]
@view step_1 [layers=main,-common,-centres,-turn,-target] [ask="What second circle through P has centre M? Find one more point on both circles by looking at an altitude."] [note="Since AP ⟂ PQ, P lies on the circle with diameter AQ. The foot E of A on BC belongs both to this circle and the nine-point circle. We can compare the circle equations without solving for P."]
@view step_2 [layers=main,common,-centres,-turn,-target] [ask="Set D = (0,0), A = (u,v), H = (u,h), Q = (q,0). What is the nine-point centre N?"] [note="The circumcentre O lies on the vertical through D and the orthocentre identity is H = A+B+C−2O. This follows by checking perpendicularity of H−A = (B−O)+(C−O) to BC, and cycling. Thus O = (0,(v−h)/2), and N = (u/2,(v+h)/4)."]
@view step_3 [layers=main,common,centres,-turn,-target] [ask="For P = (x,y), simplify EP·MN = 0 using M = ((u+q)/2,v/2). What survives?"] [note="We mean the dot product of vectors. The common chord EP is perpendicular to the line of centres, so 2q(x−u)+(v−h)y = 0. This identity also holds if the centres coincide, since then both coefficients vanish. The construction of Q requires y ≠ 0, otherwise P = Q on BC or PQ is BC."]
@view step_4 [layers=main,-common,-centres,turn,-target] [ask="Write X = A + t(−v,u−q), since AX ⟂ AQ. How can the altitude AP in right triangle QAX express x−u in terms of y?"] [note="The legs have ratio |AX|/|AQ| = |t|. Projection onto QX gives QP/QX = 1/(1+t²), hence P = (X+t²Q)/(1+t²). The coordinates give y = [v+t(u−q)]/(1+t²) and x−u = −ty. Thus the common chord identity becomes 2qt = v−h."]
@view step_5 [layers=main,-common,-centres,turn,target] [ask="Use 2qt = v−h in the dot product of HX and twice DM. Which terms cancel?"] [note="The vectors are (−tv,v−h+t(u−q)) and (u+q,v). Multiplication gives v(v−h−2qt) = 0. Therefore HX is perpendicular to DM. The construction has distinct A,Q,X and, when HX is named, distinct H,X."]
@view step_6 [layers=main,common,-centres,-turn,target] [ask="Why did the calculation keep 2qt = v−h instead of dividing by q? What happens if Q coincides with D?"] [note="For q = 0 the relation forces v = h, so H = A. Then DM lies on DA and HX is AX, already perpendicular to AQ = AD. Avoiding division by q keeps this right-triangle case in the argument."]
# A variable point on the nine-point circle
# Source: https://pythagoras.eisatopon.gr/p/cnt.2025.1.2
# Day 1, Problem 2.

A = (1.05, 4.8)
B = (-4, -2)
C = (4, -2)
abc = polygon(A, B, C)
H = orthocenter(A, B, C)
D = midpoint(B, C)
ν = ninepoint_circle(A, B, C) [color=blue]
P = on(ν, 334) [color=blue]
ap = segment(A, P)
Q = intersect(perp(P, line(A, P)), line(B, C))
X = intersect(perp(A, line(A, Q)), line(P, Q)) [color=purple]
ax = segment(A, X) [color=teal]
qx = segment(Q, X) [color=teal]
aq = segment(A, Q)
M = midpoint(A, Q)
hx = segment(H, X) [color=purple, width=2, layers=target]
dm = segment(D, M) [color=purple, width=2, layers=target]

E = foot(A, B, C) [color=orange, layers=common]
second = diameter_circle(A, Q) [color=orange, layers=common]
cut_AE = segment(A, E) [color=orange, layers=common]
cut_EP = segment(E, P) [color=orange, layers=common]

N = center(ν) [color=teal, layers=centres]
O = circumcenter(A, B, C) [color=gray, layers=centres]
axis_HO = segment(H, O) [color=teal, layers=centres]
axis_MN = segment(M, N) [color=teal, layers=centres]

r_QAX = mark_right(Q, A, X) [color=orange, layers=turn]
r_APX = mark_right(A, P, X) [color=orange, layers=turn]
legs_AP = segment(A, P) [color=orange, layers=turn]
legs_QX = segment(Q, X) [color=orange, layers=turn]
