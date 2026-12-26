@version 2
@writeup "## IGO 2019 Intermediate P1\n\nTwo circles $\\omega_1$ and $\\omega_2$ with centers $O_1$ and $O_2$ respectively intersect each other at points $A$ and $B$, and point $O_1$ lies on $\\omega_2$. Let $P$ be an arbitrary point lying on $\\omega_1$. Lines $BP, AP$ and $O_1O_2$ cut $\\omega_2$ for the second time at points $X$, $Y$ and $C$, respectively. Prove that quadrilateral $XPYC$ is a parallelogram.\n"
@title "IGO 2019 Intermediate P1 · Turn a diameter into two parallels"
@layer legs [visible=false]
@layer arc [visible=false]
@layer lines [visible=false]
@layer first [visible=false]
@layer last [visible=false]
@view start [layers=main,-legs,-arc,-lines,-first,-last] [ask="Which segment is a diameter of the teal circle? How does it give you a perpendicular at X?"] [note="The teal circle passes through O₁ and its centre O₂ lies on O₁C, so O₁C is a diameter. Hence O₁X is perpendicular to XC. We can get XC ∥ PY by showing O₁X ⟂ PA."]
@view diameter [layers=main,legs,-arc,-lines,-first,-last] [ask="To turn from XO₁ to PA, which line through X also gives an angle in the blue circle?"] [note="Use line XB, which is line PB. Work with directed line angles modulo 180°. The desired turn is ∠O₁XB + ∠BPA. This lets the two circles play different roles."]
@view arc [layers=main,legs,arc,-lines,-first,-last] [ask="What other point on the teal circle sees chord O₁B? Which triangle has two equal blue radii?"] [note="Teal cyclicity gives ∠O₁XB = ∠O₁AB. The isosceles triangle O₁AB has OA and OB as equal radii, writing O for O₁. Its base angle complements half its angle at O."]
@view turn [layers=main,legs,arc,lines,-first,-last] [ask="How does ∠BPA supply the missing half-angle? Why does the calculation survive a change of arc?"] [note="On the blue circle ∠BPA is half the directed central angle BO₁A modulo 180°. Thus ∠O₁AB + ∠BPA = 90° modulo 180°. Moving P to the other arc changes an ordinary angle to its supplement but leaves the directed line calculation valid."]
@view one [layers=main,legs,-arc,lines,first,-last] [ask="What does the pair of right angles give? Can you name the second pair before it appears?"] [note="Since both XC and AP are perpendicular to O₁X, we get XC ∥ PY. Interchanging A with B and Y with X should give YC ∥ PX."]
@view finish [layers=main,-legs,-arc,-lines,-first,last] [ask="Which coincidences must be excluded to have the declared parallelogram?"] [note="Repeat at Y. We have two pairs of opposite parallel sides, hence XPYC is a parallelogram whenever four distinct vertices and the required lines exist. Exclude P = A or B, where a secant is undefined. If only the auxiliary segment O₁X or O₁Y collapses, approach P along the blue circle. The two parallelisms survive by continuity when the four vertices stay distinct."]
# A variable point on one of two intersecting circles

O_1 = (-1.5, 0)
O_2 = (1.5, 0)
ω_1 = circle(O_1, 2.3) [color=blue, label="ω_1"]
ω_2 = circle(O_2, O_1) [color=teal, label="ω_2"]
A = intersect(ω_1, ω_2, orient(+))
B = intersect(ω_1, ω_2, orient(-))
P = on(ω_1, 135) [label_angle=80, label_dist=11]
C = intersect(line(O_1, O_2), ω_2, other(O_1))
X = intersect(line(B, P), ω_2, other(B))
Y = intersect(line(A, P), ω_2, other(A))
base = segment(O_1, C) [color=gray, dash=dashed]
bx = segment(B, X) [color=gray, dash=dashed]
ay = segment(A, Y) [color=gray, dash=dashed]
quad = polygon(X, P, Y, C) [color=purple, layers=last]

ox = segment(O_1, X) [color=orange, layers=legs]
xc = segment(X, C) [color=orange, layers=legs]

oa = segment(O_1, A) [color=blue, layers=arc]
ob = segment(O_1, B) [color=blue, layers=arc]
ab = segment(A, B) [color=teal, layers=arc]

sPB = segment(P, B) [color=purple, dash=dashed, layers=lines]
sPA = segment(P, A) [color=purple, dash=dashed, layers=lines]

sPY = segment(P, Y) [color=orange, layers=first]

oy = segment(O_1, Y) [color=orange, layers=last]

claim parallel(line(X, P), line(Y, C))
claim parallel(line(P, Y), line(C, X))
