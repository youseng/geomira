@version 2
@writeup "## ISL 2006 G5\n\nIn triangle $ABC$, let $J$ be the centre of the excircle tangent to side $BC$ at $A_1$ and to the extensions of sides $AC$ and $AB$ at $B_1$ and $C_1$, respectively. Suppose that the lines $A_1B_1$ and $AB$ are perpendicular and intersect at $D$. Let $E$ be the foot of the perpendicular from $C_1$ to line $DJ$.\n\nDetermine the angles $\\angle BEA_1$ and $\\angle AEB_1$.\n"
@title "ISL 2006 G5 · Three circles with one shared power"
@layer candidates [visible=false]
@layer first [visible=false]
@layer radii [visible=false]
@layer answers [visible=false]
@view guess [layers=main,-candidates,-first,-radii,-answers] [ask="Focus on D. Which two right angles there have endpoints exactly matching the two angles we need at E?"] [note="Since A₁B₁ is perpendicular to AB, ∠BDA₁ and ∠ADB₁ are right angles. This suggests circles on diameters BA₁ and AB₁. Each already passes through D."]
@view require [layers=main,candidates,-first,-radii,-answers] [ask="If both of those circles pass through E, what will their powers at J have in common?"] [note="Then line JDE meets each circle at D and E. For each one the power at J should be JD · JE. To find that product, exploit the one given right angle at E."]
@view known [layers=main,-candidates,first,-radii,-answers] [ask="Which diameter circle contains E because C₁E is perpendicular to DJ? Find a tangent to it from J."] [note="E lies on the circle of diameter DC₁. JC₁ is perpendicular to its diameter, hence tangent there. Thus JD · JE = JC₁². The excircle now supplies two more segments with this same square."]
@view power [layers=main,candidates,-first,radii,-answers] [ask="JA₁ = JB₁ = JC₁. Why are JA₁ and JB₁ tangents to the two candidate circles?"] [note="JA₁ is perpendicular to side BC, which contains the diameter BA₁. Likewise JB₁ is perpendicular to AC, the line of diameter AB₁. Each circle therefore has power JD · JE at J."]
@view recover [layers=main,candidates,-first,-radii,answers] [ask="Both circles contain D. What fixes their other crossing with line JD, and hence both requested angles?"] [note="Their powers are positive, so the other crossing lies on the same ray from J as D and its distance from J is forced to equal JE. Hence E lies on both circles and ∠BEA₁ = ∠AEB₁ = 90°."]
@view transfer [layers=main,candidates,first,-radii,-answers] [ask="Would equal powers alone have been sufficient to put a second point on all three circles?"] [note="We used the shared point D as well. Since all three also have equal power at J, line JD is their common radical axis. Reuse this idea when three different diameters pass through one point."]
# An excircle and two unknown angles

A = (-4, 0)
B = (4, 0)
C = on(perp_bisector(A, B), 3/5)
abc = polygon(A, B, C)
J = excenter(A, B, C)
w = excircle(A, B, C) [color=teal]
A_1 = foot(J, B, C)
B_1 = foot(J, A, C)
C_1 = foot(J, A, B)
s_1 = segment(A, B_1) [color=gray]
s_2 = segment(A, C_1) [color=gray]
D = intersect(line(A_1, B_1), line(A, B))
E = foot(C_1, D, J)
s_3 = segment(B_1, D) [color=blue]
s_4 = segment(D, J) [color=blue]
s_5 = segment(C_1, E) [color=blue]
s_6 = segment(E, A) [color=purple, layers=answers]
s_7 = segment(E, B) [color=purple, layers=answers]
s_8 = segment(E, A_1) [color=purple, layers=answers]
s_9 = segment(E, B_1) [color=purple, layers=answers]

w_1 = diameter_circle(B, A_1) [color=purple, dash=dashed, layers=candidates]
w_2 = diameter_circle(A, B_1) [color=orange, dash=dashed, layers=candidates]

w_3 = diameter_circle(D, C_1) [color=blue, layers=first]
jc = segment(J, C_1) [color=blue, layers=first]

ja = segment(J, A_1) [color=purple, layers=radii]
jb = segment(J, B_1) [color=orange, layers=radii]
r = segment(J, C_1) [color=blue, layers=radii]

claim on(E, w_3)
claim on(E, w_1)
claim on(E, w_2)
