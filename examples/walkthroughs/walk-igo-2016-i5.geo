@version 2
@writeup "## IGO 2016 Intermediate P5\n\nLet the circles $\\omega$ and $\\omega'$ intersect in points $A$ and $B$. Tangent to circle $\\omega$ at $A$ intersects $\\omega'$ in $C$ and tangent to circle $\\omega'$ at $A$ intersects $\\omega$ in $D$. Suppose that the internal bisector of $\\angle CAD$ intersects $\\omega$ and $\\omega'$ at $E$ and $F$, respectively, and the external bisector of $\\angle CAD$ intersects $\\omega$ and $\\omega'$ in $X$ and $Y$, respectively.\n\nProve that the perpendicular bisector of $XY$ is tangent to the circumcircle of triangle $BEF$.\n"
@title "IGO 2016 Intermediate P5 · Find the contact point by crossing two chords"
@layer diameters [visible=false]
@layer axes [visible=false]
@layer chords [visible=false]
@layer ring [visible=false]
@layer tangent [visible=false]
@view start [layers=main,-diameters,-axes,-chords,-ring,-tangent] [ask="EF and XY are perpendicular at A. Which two chords must therefore be diameters of the original circles?"] [note="By the right angles EAX and FAY, the diameters are EX and FY. Extend their lines to meet at T. The aim is to put T on the perpendicular bisector of XY and on the circle through B,E,F."]
@view cross [layers=main,diameters,-axes,-chords,-ring,-tangent] [ask="At A the two tangents are mirror directions across EF. How does the tangent–chord theorem compare EX and FY?"] [note="Use directed line angles modulo 180°. Chord EA gives ∠(EX,XY)=∠EXA=∠(EA,AC). Chord AF gives ∠(XY,FY)=∠AYF=∠(AD,AF). The right sides agree because EF bisects ∠CAD. Thus XY bisects the directions EX and FY. These directions are distinct since the angle at A is strictly between 0° and 180°."]
@view symmetry [layers=main,diameters,axes,-chords,-ring,-tangent] [ask="The diameter lines have mirror directions about the two bisectors. What does this imply for the distances from T?"] [note="Reflect in the line through T parallel to XY. It exchanges the lines TE and TF while keeping EF as a line, so it sends E to F and TE=TF. The perpendicular mirror through T also exchanges those lines and keeps XY as a line, giving TX=TY. Thus T lies on both perpendicular bisectors."]
@view circle [layers=main,diameters,-axes,chords,-ring,-tangent] [ask="Split the directed angle from TE to TF at the line XY. Which angles at B can replace the two pieces?"] [note="Modulo 180°, ∠(TE,TF)=∠EXA+∠AYF. Chord EA in ω gives ∠EXA=∠EBA. Chord AF in ω′ gives ∠AYF=∠ABF. The sum is ∠EBF, so T lies on the circumcircle of BEF. If T=B this last conclusion already holds."]
@view radial [layers=main,diameters,axes,-chords,ring,-tangent] [ask="T lies on the new circle and is equidistant from E and F. Which line through T must contain the centre?"] [note="The centre lies on the perpendicular bisector of EF. This line goes through T since TE=TF. Thus the radius to T lies on a line parallel to XY."]
@view finish [layers=main,diameters,axes,-chords,ring,tangent] [ask="Which line through T is perpendicular to that radius? Why was the second equality TX=TY needed?"] [note="The perpendicular bisector of XY is perpendicular to that radius and passes through T because TX=TY. It is exactly the tangent at T. The construction presumes distinct E,F and distinct X,Y, as required for the stated circle and bisector."]
# The internal and external bisectors of a tangent angle

O_1 = (-2, 0) [hidden]
O_2 = (2, 0) [hidden]
A = (-1.6, 3) [label_angle=75, label_dist=11]
ω = circle(O_1, A) [color=blue, label="ω", label_angle=355, label_dist=20]
ω' = circle(O_2, A) [color=teal, label="ω'"]
B = intersect(ω, ω', other(A))
C = intersect(tangent(A, ω), ω', other(A))
D = intersect(tangent(A, ω'), ω, other(A))
s_1 = segment(A, C) [color=blue]
s_2 = segment(A, D) [color=teal]
g = bisector(C, A, D) [color=gray]
h = ext_bisector(C, A, D) [color=gray]
E = intersect(g, ω, other(A)) [label_angle=143, label_dist=16]
F = intersect(g, ω', other(A)) [label_angle=330, label_dist=11]
X = intersect(h, ω, other(A))
Y = intersect(h, ω', other(A))
u = circumcircle(B, E, F) [color=purple, layers=ring]
b = perp_bisector(X, Y) [color=purple, layers=tangent]
M = midpoint(X, Y) [hidden]

ex = line(E, X) [color=orange, layers=diameters]
fy = line(F, Y) [color=orange, layers=diameters]
T = intersect(ex, fy) [layers=diameters]

p = perp_bisector(E, F) [color=blue, dash=dashed, layers=axes]
m = segment(T, midpoint(X, Y)) [color=teal, layers=axes]

be = segment(B, E) [color=blue, layers=chords]
bf = segment(B, F) [color=teal, layers=chords]
ba = segment(B, A) [color=gray, layers=chords]

claim TX = TY
claim TE = TF
claim tangent(b, u)
