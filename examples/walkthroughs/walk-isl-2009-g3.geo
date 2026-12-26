@version 2
@writeup "## ISL 2009 G3\n\nLet $ABC$ be a triangle. The incircle of $ABC$ touches the sides $AB$ and $AC$ at the points $Z$ and $Y$, respectively. Let $G$ be the point where the lines $BY$ and $CZ$ meet, and let $R$ and $S$ be points such that the two quadrilaterals $BCYR$ and $BCSZ$ are parallelograms.\n\nProve that $GR=GS$.\n"
@title "ISL 2009 G3 · One excircle and two equal powers"
@layer local [visible=false]
@layer outer [visible=false]
@layer compare [visible=false]
@layer contrast [visible=false]
@layer result [visible=false]
@view start [layers=main,-local,-outer,-compare,-contrast,-result] [ask="Call the incircle contact on BC point X. If BX = x and CX = y, how long are CS, BR, ZS and YR?"] [note="Equal tangents give BZ = x and CY = y. Using opposite sides of the two parallelograms yields CS = x and BR = y. Also ZS = YR = BC = x + y. Look for a circle with these lengths as tangent lengths from C,B,Z,Y."]
@view excircle [layers=main,local,outer,-compare,-contrast,-result] [ask="Let the A-excircle touch BC at T and the extensions of AB and AC at P and Q. Can you show BT = y and CT = x?"] [note="We have BT + CT = x + y. Also AB + BT = AP = AQ = AC + CT, and AC − AB = y − x because AZ = AY. Thus BT − CT = y − x, giving the two lengths."]
@view first [layers=main,-local,outer,compare,-contrast,-result] [ask="Now CQ = x = CS and ZP = x + y = ZS. Where is the locus of points W whose power to the excircle equals WS²?"] [note="Write J and r for its center and radius. The condition WJ² − r² = WS² is linear in the coordinates of W, since the quadratic terms cancel. It gives a line perpendicular to JS. Both C and Z are on it, since CQ and ZP are tangent segments."]
@view second [layers=main,-local,outer,-compare,contrast,-result] [ask="Every W on CZ has power WS². Which two tangent lengths identify the corresponding line for WR²?"] [note="BP = y = BR and YQ = y + x = YR. Thus the same subtraction of squares places all points of BY on the line where power equals WR². This trades both proposed distances for power to one circle."]
@view finish [layers=main,-local,outer,-compare,-contrast,result] [ask="At G, what do the lines CZ and BY say about GR and GS?"] [note="The intersection G satisfies GS² = GJ² − r² = GR². Both quantities are squared distances, so the positive lengths agree."]
@view check [layers=main,local,-outer,-compare,-contrast,result] [ask="We used an excircle even though only the incircle was given. Which equality explains why the incircle alone would fail?"] [note="At C the required tangent length is CS = x, while the incircle gives CY = y, generally different. At Z the incircle has zero power while ZS = x + y is positive. The excircle provides both required tangent lengths."]
# Two parallelograms from incircle contacts

A = (-1.3, 6.6) [label_angle=90, label_dist=9]
B = (-4, 0)
C = (4, 0) [label_angle=15, label_dist=7]
abc = polygon(A, B, C)
w = incircle(A, B, C) [color=gray]
Z = foot(center(w), line(A, B)) [label_angle=120, label_dist=14]
Y = foot(center(w), line(A, C))
G = intersect(line(B, Y), line(C, Z)) [label_angle=345, label_dist=9]
R = translate(Y, C, B)
S = translate(Z, B, C)
s_1 = segment(B, Y) [color=gray]
s_2 = segment(C, Z) [color=gray]
s_3 = segment(Y, R) [color=blue]
s_4 = segment(R, B) [color=blue]
s_5 = segment(Z, S) [color=teal]
s_6 = segment(S, C) [color=teal]
s_7 = segment(G, R) [color=purple, layers=result]
s_8 = segment(G, S) [color=purple, layers=result]

X = foot(center(w), B, C) [color=orange, label_angle=217, label_dist=9, layers=local]

ex = excircle(A, B, C) [color=orange, dash=dashed, layers=outer]
J = center(ex) [color=orange, layers=outer]
P = foot(J, A, B) [layers=outer]
Q = foot(J, A, C) [layers=outer]
T = foot(J, B, C) [label_angle=316, label_dist=9, layers=outer]
bp = segment(B, P) [color=orange, layers=outer]
cq = segment(C, Q) [color=orange, layers=outer]

cs = segment(C, S) [color=teal, width=2, layers=compare]
zs = segment(Z, S) [color=teal, width=2, layers=compare]
cz = line(C, Z) [color=teal, layers=compare]

br = segment(B, R) [color=blue, width=2, layers=contrast]
yr = segment(Y, R) [color=blue, width=2, layers=contrast]
by = line(B, Y) [color=blue, layers=contrast]
