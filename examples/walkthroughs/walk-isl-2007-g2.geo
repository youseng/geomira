@version 2
@writeup "## ISL 2007 G2\n\nGiven an isosceles triangle $ABC$ with $AB=AC$. The midpoint of side $BC$ is denoted by $M$. Let $X$ be a variable point on the shorter arc $MA$ of the circumcircle of triangle $ABM$. Let $T$ be the point in the angle domain $BMA$, for which $\\angle TMX=90^\\circ$ and $TX=BX$.\n\nProve that $\\angle MTB-\\angle CTM$ does not depend on $X$.\n"
@title "ISL 2007 G2 · Subtracting angles on a moving diameter circle"
@layer mid [visible=false]
@layer diameter [visible=false]
@layer angle [visible=false]
@layer checkArc [visible=false]
@view midpoint [layers=main,-mid,-diameter,-angle,-checkArc] [ask="TX = BX. What does the midpoint N of BT tell us both about XN and about MN?"] [note="XN is the perpendicular bisector of BT and bisects ∠BXT. Also MN joins midpoints of BT and BC, so MN ∥ TC. The two properties link the requested angles to the same point X."]
@view diameter [layers=main,mid,-diameter,-angle,-checkArc] [ask="XN bisects ∠BXT and is perpendicular to BT. With MN ∥ TC, which right angles put M and N on the circle of diameter XT?"] [note="∠TMX = 90° is given. Since N lies on BT we also have ∠TNX = 90°, giving the common circle. We will first compute with directed angles modulo 180°."]
@view first [layers=main,mid,diameter,-angle,-checkArc] [ask="On this circle ∠MTB = ∠MTN = ∠MXN. Use MN ∥ TC to move ∠CTM to M and then to X. What do you get?"] [note="The parallel lines give ∠CTM = ∠NMT modulo 180°. Chord NT moves that angle to ∠NXT. Since XN is the bisector this also equals ∠BXN."]
@view difference [layers=main,mid,diameter,angle,-checkArc] [ask="Now ∠CTM = ∠NXT = ∠BXN. Subtract it from ∠MXN. Which fixed chord on the original circle does the result subtend?"] [note="The difference is ∠MXB. Both X and A subtend chord MB from the same side, so ∠MXB = ∠MAB. The two angles at T and the angle MAB have the same orientation, so the ordinary difference is congruent to ∠MAB modulo 180°."]
@view range [layers=main,-mid,-diameter,-angle,checkArc] [ask="We have ∠MAB modulo 180°. Could the difference be ∠MAB − 180°? Compare TM² = BX² − MX² with BM²."] [note="The short arc from M to A lies on the side of AM away from B since AB is a diameter. Thus ∠BMX is obtuse and BX² > BM² + MX². Consequently TM > BM. As M is the midpoint of BC, T is outside the disk with diameter BC, hence ∠BTC < 90°."]
@view check [layers=main,-mid,-diameter,angle,-checkArc] [ask="Both angles at T are acute, so their difference is between −90° and 90°. What constant have we found?"] [note="The only number in that interval congruent to the acute angle ∠MAB is ∠MAB itself. It depends only on the original triangle and equals half its vertex angle at A."]
# A moving point on a short arc

B = (-4, 0)
C = (4, 0)
A = on(perp_bisector(B, C), 0.69)
M = midpoint(B, C)
abc = polygon(A, B, C)
w = circumcircle(A, B, M) [color=blue]
X = on(w, 5)
T = intersect(perp(M, line(M, X)), circle(X, B), near(B))
s_1 = segment(M, A) [color=gray]
s_2 = segment(M, X) [color=gray]
s_3 = segment(B, X) [color=gray]
s_4 = segment(T, M) [color=teal]
s_5 = segment(T, X) [color=teal]
s_6 = segment(T, B) [color=teal]
s_7 = segment(T, C) [color=teal]

N = midpoint(B, T) [layers=mid]
xn = segment(X, N) [color=orange, layers=mid]
mn = segment(M, N) [color=orange, layers=mid]
rn = mark_right(T, N, X) [layers=mid]
rm = mark_right(T, M, X) [layers=mid]

g = diameter_circle(X, T) [color=orange, layers=diameter]

bm = segment(B, M) [color=purple, layers=angle]
ab = segment(A, B) [color=purple, layers=angle]
ma = segment(M, A) [color=teal, layers=angle]

d = diameter_circle(B, C) [color=purple, layers=checkArc]
mt = segment(M, T) [color=orange, layers=checkArc]
