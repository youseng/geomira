@version 2
@writeup "## IGO 2020 Advanced P2\n\nLet $\\triangle ABC$ be an acute-angled triangle with its incenter $I$. Suppose that $N$ is the midpoint of the arc $\\widehat{BAC}$ of the circumcircle of triangle $\\triangle ABC$, and $P$ is a point such that $ABPC$ is a parallelogram. Let $Q$ be the reflection of $A$ over $N$, and $R$ the projection of $A$ on $\\overline{QI}$. Show that the line $\\overline{AI}$ is tangent to the circumcircle of triangle $\\triangle PQR$.\n"
@title "IGO 2020 Advanced P2 · Shrink the circle into two power tests"
@layer shrink [visible=false]
@layer image [visible=false]
@layer power [visible=false]
@layer chord [visible=false]
@layer result [visible=false]
@view read [layers=main,-shrink,-image,-power,-chord,-result] [viewport=2,1.4,17] [frame=370,420] [ask="A and P are opposite vertices of a parallelogram. If we halve AP and AQ from A, which familiar points do we get?"] [note="Write M for the midpoint of BC. The diagonals give M as the midpoint of AP, and the reflection gives N as the midpoint of AQ. A dilation about A fixes the line AI and preserves tangency."]
@view half [layers=main,shrink,-image,-power,-chord,-result] [viewport=2,1.4,17] [frame=370,420] [ask="Halving sends P,Q to M,N. With S the midpoint of AI and T the midpoint of AR, where is the new right angle?"] [note="Q,I,R map to N,S,T, so AT ⟂ NS. The desired image circle is MNT. We will find its contact on AI by producing the same tangent circle twice."]
@view height [layers=main,shrink,image,-power,-chord,-result] [viewport=2,1.4,17] [frame=370,420] [ask="N and the other arc midpoint D are diametrically opposite. Why is SAN right, and what does its altitude say about ST·SN?"] [note="The internal angle bisector AI meets the circumcircle at the other midpoint D of arc BC. As ND is a diameter, ∠NAD = 90°. Project A onto the hypotenuse SN of SAN. Similar triangles give ST·SN = SA²."]
@view first [layers=main,shrink,image,power,-chord,-result] [viewport=2,1.4,17] [frame=370,420] [ask="ST·SN = SA² = SI². What does this tell us about the circle through I, N and T?"] [note="Power at S shows SI tangent at I to that circle. We now want M on it. The line MN is a secant through D, so use the point D on the tangent as a second power station."]
@view second [layers=main,shrink,image,power,chord,-result] [viewport=2,1.4,17] [frame=370,420] [ask="For M on the circle we need DM·DN = DI². Which right triangle gives DM·DN, and why is DB = DI?"] [note="Triangle DBN is right at B with altitude BM to DN, so DM·DN = DB². The two equal angles in DBI are ∠DBI and ∠BID. Both are (A+B)/2 by the arc midpoint, the bisectors and the exterior angle at I. Hence DB = DI."]
@view unique [layers=main,shrink,image,power,chord,-result] [viewport=2,1.4,17] [frame=370,420] [ask="Thus AI touches both (INT) and (INM) at I. Why must the two circles coincide?"] [note="Their centres each lie on the perpendicular to AI at I and the perpendicular bisector of IN. Those lines determine a unique centre. Thus M,N,T lie on one circle tangent to AI at I."]
@view back [layers=main,shrink,-image,-power,-chord,result] [ask="Doubling from A returns the circle to (PQR). Where is its contact, and why was halving the useful scale?"] [note="The contact is the reflection of A in I. Halving made N a vertex of the circle and converted the midpoint S into an equal-power witness. As usual the statement presupposes that the indicated circles are defined."]
# An arc midpoint and the reflected vertex

B = (-4, 0)
C = (4, 0)
A = (-3, 7)
abc = polygon(A, B, C)
I = incenter(A, B, C)
Γ = circumcircle(A, B, C) [color=blue]
N = intersect(Γ, perp_bisector(B, C), same_side(A, line(B, C)))
P = translate(B, A, C) [label_angle=260]
bp = segment(B, P)
pc = segment(P, C)
Q = reflect(A, N)
aq = segment(A, Q) [color=gray, dash=dashed]
qi = line(Q, I) [color=gray]
R = foot(A, qi)
ar = segment(A, R) [color=teal]
right = mark_right(A, R, Q)
w = circumcircle(P, Q, R) [color=teal, layers=result]
ai = line(A, I) [color=purple]

M = midpoint(B, C) [layers=shrink]
S = midpoint(A, I) [color=teal, layers=shrink]
T = midpoint(A, R) [color=teal, label_angle=285, label_dist=11, layers=shrink]
ap = segment(A, P) [color=gray, dash=dashed, layers=shrink]
st = segment(S, N) [color=teal, layers=shrink]
ta = mark_right(A, T, N) [color=teal, layers=shrink]

D = intersect(Γ, ai, other(A)) [color=purple, layers=image]
dn = segment(D, N) [color=purple, layers=image]
an = segment(A, N) [color=orange, layers=image]
ran = mark_right(N, A, D) [color=orange, layers=image]

small = circumcircle(I, N, T) [color=orange, layers=power]
si = segment(S, I) [color=orange, layers=power]

di = segment(D, I) [color=orange, layers=chord]
db = segment(D, B) [color=orange, layers=chord]
bn = segment(B, N) [color=purple, layers=chord]
bi = segment(B, I) [color=purple, layers=chord]

U = reflect(A, I) [color=orange, layers=result]
au = segment(A, U) [color=orange, layers=result]
claim DB = DI
claim on(M, small)
claim tangent(ai, small)
claim on(U, w)
claim tangent(ai, w)
