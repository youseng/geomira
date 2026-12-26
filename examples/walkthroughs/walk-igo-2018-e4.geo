@version 2
@writeup "## IGO 2018 Elementary P4\n\nThere are two circles with centers $O_1,O_2$ lie inside of circle $\\omega$ and are tangent to it. Chord $AB$ of $\\omega$ is tangent to these two circles such that they lie on opposite sides of this chord. Prove that $\\angle O_1AO_2 + \\angle O_1BO_2 > 90^\\circ$.\n"
@title "IGO 2018 Elementary P4 · Bound one angle by a pair of tangents"
@layer touch [visible=false]
@layer quad [visible=false]
@layer first [visible=false]
@layer chords [visible=false]
@layer second [visible=false]
@view start [layers=main,-touch,-quad,-first,-chords,-second] [ask="How could two points on opposite arcs of AB supply an exact angle sum to compare with 90°?"] [note="The two tangency points X and Y with ω lie on opposite sides of AB. The angles AXB and AYB sum to 180°. We can use the other two angles of the same cyclic quadrilateral as well."]
@view touch [layers=main,touch,quad,-first,-chords,-second] [ask="Since X,A,Y,B are cyclic, what would it suffice to show at A and again at B?"] [note="Their opposite angles XAY and XBY sum to 180°. It suffices to show that AO₁ and AO₂ enclose more than half of ∠XAY, and likewise at B. Split the comparison at ray AB."]
@view tangent [layers=main,touch,-quad,first,-chords,-second] [ask="Reflect ray AB in AO₁ to get the second tangent from A. Where does ray AX lie relative to these two tangents?"] [note="Both tangent rays touch the first inner circle and AO₁ bisects the angle between them. Every ray from A through a point on the small circle lies in this wedge. In particular AX lies inside it."]
@view strict [layers=main,touch,-quad,first,chords,-second] [ask="Could X be a point of contact of a tangent from A? Why is the comparison strict?"] [note="The tangent at X to the small circle is also the tangent to ω at X. That line cannot contain a second point A of ω. Also X cannot equal A since the tangent AB would then touch ω at A. Thus ∠XAB < 2∠O₁AB."]
@view both [layers=main,touch,quad,-first,-chords,second] [ask="Do the two wedges at A add or subtract? What changes at B?"] [note="The two circles are on opposite sides of AB. Adding ∠XAB < 2∠O₁AB and ∠BAY < 2∠BAO₂ gives ∠XAY < 2∠O₁AO₂. The rays AO₁ and AO₂ each make an acute angle with AB because both contacts are interior to the chord. At B the same argument applies."]
@view finish [layers=main,touch,quad,-first,-chords,-second] [ask="How do the two strict comparisons combine with cyclicity?"] [note="Adding the two strict inequalities gives 180° < 2(∠O₁AO₂+∠O₁BO₂). Using the contacts as the cyclic vertices avoided having to intersect the new tangent lines with one another."]
# Two inscribed circles tangent to opposite sides of a chord

O = (0, 0) [hidden]
r = param(3, 7, 5)
ω = circle(O, r) [label="ω", color=blue]
A = on(ω, 189)
B = on(ω, 351)
s = segment(A, B)
P = on(s, 19/50) [label=""]
Q = on(s, 3/5) [label=""]

# Lay off the outer radius from each contact along the corresponding normal.
g = perp(O, s) [hidden]
U = intersect(g, ω, along(+)) [hidden]
V = intersect(g, ω, along(-)) [hidden]
O_1 = intersect(perp(P, s), perp_bisector(O, translate(P, O, U)))
O_2 = intersect(perp(Q, s), perp_bisector(O, translate(Q, O, V)))
u = circle(O_1, P) [color=teal]
v = circle(O_2, Q) [color=purple]
s_1 = segment(A, O_1) [color=teal]
s_2 = segment(B, O_1) [color=teal]
s_3 = segment(A, O_2) [color=purple]
s_4 = segment(B, O_2) [color=purple]

X = intersect(ray(O, O_1), ω, along(+)) [color=teal, layers=touch]
Y = intersect(ray(O, O_2), ω, along(+)) [color=purple, layers=touch]

ring = polygon(X, A, Y, B) [color=orange, layers=quad]

a = ray(A, reflect(B, line(A, O_1))) [color=teal, dash=dashed, layers=first]

sAX = segment(A, X) [color=orange, layers=chords]

b = ray(A, reflect(B, line(A, O_2))) [color=purple, dash=dashed, layers=second]
