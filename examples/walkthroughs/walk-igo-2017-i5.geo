@version 2
@writeup "## IGO 2017 Intermediate P5\n\nLet $X,Y$ be two points on the side $BC$ of triangle $ABC$ such that $2XY=BC$. ($X$ is between $B,Y$) Let $AA'$ be the diameter of the circumcircle of triangle $AXY$. Let $P$ be the point where $AX$ meets the perpendicular from $B$ to $BC$, and $Q$ be the point where $AY$ meets the perpendicular from $C$ to $BC$. Prove that the tangent line from $A'$ to the circumcircle of $AXY$ passes through the circumcenter of triangle $APQ$.\n"
# Explore with X. Keep the indicated order, incidences and nondegenerate cuts. Reset to the opening for the prompts.
@title "IGO 2017 Intermediate P5 · Compare the projections of three segments"
@layer feet [visible=false]
@layer shift [visible=false]
@layer project [visible=false]
@layer translateFeet [visible=false]
@layer connect [visible=false]
@layer tangent [visible=false]
@view start [layers=main,-feet,-shift,-project,-translateFeet,-connect,-tangent] [ask="Let O be the centre of circle APQ. On lines AX and AY we already know the projections of A′. Where does O project?"] [note="Since AA′ is a diameter, A′ projects to X and Y. The perpendiculars from O to chords AP and AQ meet them at their midpoints U and V. The direction of OA′ is hidden in these two pairs of projections."]
@view midpoints [layers=main,feet,-shift,-project,-translateFeet,-connect,-tangent] [ask="UV joins the midpoints of AP and AQ. What is its displacement parallel to BC, measured from U toward V?"] [note="As a vector UV is half of PQ. Since P and Q project onto B and C, its component along BC is BC/2, exactly XY. This suggests translating the segment XY to end at V."]
@view shift [layers=main,feet,shift,-project,-translateFeet,-connect,-tangent] [ask="Choose W so that WV equals XY as a vector. Why is UW perpendicular to WV?"] [note="The vectors UV and WV have the same component along BC. Their difference UW therefore has zero component in that direction. Since WV is parallel to BC, UV²=UW²+WV². The identity still holds if U=W."]
@view rule [layers=main,feet,-shift,project,-translateFeet,-connect,-tangent] [ask="Let α=∠XAY. Project one vector of length d onto two lines meeting at α. How far apart are the two projected tips?"] [note="Give the vector a common tail at the intersection of the two lines. Both projection tips lie on the circle whose diameter is that vector. The chord joining the tips subtends α or its supplement at the tail, so its length is d sin α. The same identity holds for a zero vector or a projection at the tail, directly or by continuity."]
@view twice [layers=main,feet,shift,project,translateFeet,-connect,-tangent] [ask="Applying this to AA′ and AO gives XY=AA′ sin α and UV=AO sin α. Which vector has XU and XW as its two projections?"] [note="The projection of the displacement A′O onto AX is XU, since the endpoints project to X and U. On AY the corresponding vector is YV. By the translation defining W, XW=YV as vectors. Thus both projections now start at X, and the same rule gives UW=A′O sin α."]
@view cancel [layers=main,feet,shift,-project,-translateFeet,connect,-tangent] [ask="Insert these three lengths in UV²=UW²+WV², recalling WV=XY. What remains after cancelling sin² α?"] [note="The lines AX and AY are distinct, so sin α≠0. We obtain AO²=A′O²+AA′². Unless O=A′, the converse of Pythagoras gives OA′ perpendicular to AA′. If O=A′ the incidence already holds."]
@view finish [layers=main,-feet,-shift,-project,-translateFeet,connect,tangent] [ask="Why does the right angle occur at the required point of contact? Where was the hypothesis 2XY=BC used?"] [note="The radius to A′ lies along AA′. Hence the perpendicular through A′ is exactly the tangent and contains O. We used the half-length condition to match the component of UV to XY, making UW perpendicular to WV."]
# A diameter and two perpendiculars to the base

A = (-0.6, 2.4)
B = (-4, 0)
C = (4, 0)
abc = polygon(A, B, C)
M = midpoint(B, C) [hidden]
X = on(segment(B, M), 5/8)
Y = translate(X, B, M)
u = circumcircle(A, X, Y) [color=blue]
A' = reflect(A, center(u))
s_1 = segment(A, A') [color=blue]
P = intersect(line(A, X), perp(B, line(B, C)))
Q = intersect(line(A, Y), perp(C, line(B, C)))
s_2 = segment(A, P) [color=gray]
s_3 = segment(A, Q) [color=gray]
s_4 = segment(B, P) [color=gray]
s_5 = segment(C, Q) [color=gray]
r_1 = mark_right(P, B, C)
r_2 = mark_right(B, C, Q)
O = circumcenter(A, P, Q) [label_angle=240, label_dist=13]
v = circumcircle(A, P, Q) [color=teal, dash=dashed]
t = tangent(A', u) [color=purple, layers=tangent]

U = midpoint(A, P) [layers=feet]
V = midpoint(A, Q) [layers=feet]
uv = segment(U, V) [color=orange, width=2, layers=feet]
ou = segment(O, U) [color=teal, dash=dashed, layers=feet]
ov = segment(O, V) [color=teal, dash=dashed, layers=feet]
xy = segment(X, Y) [color=blue, width=2, layers=feet]

W = translate(V, Y, X) [layers=shift]
wv = segment(W, V) [color=blue, width=2, layers=shift]
uw = segment(U, W) [color=purple, width=2, layers=shift]
rt = mark_right(U, W, V) [color=purple, layers=shift]

ao1 = segment(A, O) [color=teal, layers=project]
dx = segment(A', X) [color=blue, dash=dashed, layers=project]
dy = segment(A', Y) [color=blue, dash=dashed, layers=project]
ring = diameter_circle(A, O) [color=teal, dash=dashed, layers=project]
alpha = mark_angle(X, A, Y) [color=orange, layers=project]

xw = segment(X, W) [color=purple, width=2, layers=translateFeet]
xu = segment(X, U) [color=orange, width=2, layers=translateFeet]
yv = segment(Y, V) [color=purple, width=2, layers=translateFeet]

ao = segment(A, O) [color=teal, width=2, layers=connect]
oo = segment(A', O) [color=purple, width=2, layers=connect]

r = mark_right(A, A', O) [color=purple, layers=tangent]

claim O on t
claim WV = XY
