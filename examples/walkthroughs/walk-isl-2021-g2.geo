@version 2
@writeup "## ISL 2021 G2\n\nLet $ABCD$ be a convex quadrilateral circumscribed around a circle with centre $I$. Let $\\omega$ be the circumcircle of the triangle $ACI$. The extensions of $BA$ and $BC$ beyond $A$ and $C$ meet $\\omega$ at $X$ and $Z$, respectively. The extensions of $AD$ and $CD$ beyond $D$ meet $\\omega$ at $Y$ and $T$, respectively.\n\nProve that the perimeters of the (possibly self-intersecting) quadrilaterals $ADTX$ and $CDYZ$ are equal.\n"
@title "ISL 2021 G2 · Reflecting chords to compare perimeters"
@layer chords [visible=false]
@layer mirror [visible=false]
@layer contacts [visible=false]
@layer lengths [visible=false]
@layer compare [visible=false]
@view start [layers=main,-chords,-mirror,-contacts,-lengths,-compare] [ask="Separate chords XT and YZ from the other six lengths. Which fixed point on the large circle sees equal chords?"] [note="Try the tangential quadrilateral’s center I, which also lies on the circle through A and C. The sides at A and C supply angle bisectors. Look for pairs of equal chords starting at I."]
@view chords [layers=main,chords,-mirror,-contacts,-lengths,-compare] [ask="AI and CI bisect the interior angles. Which pairs of inscribed angles are supplementary because X and Z are on extensions?"] [note="At A, ∠XAI + ∠IAY = 180° since AX points opposite AB and AY follows AD. At C, ∠TCI + ∠ICZ = 180° for the analogous reason. Supplementary inscribed angles cut equal chords, giving IX = IY and IT = IZ."]
@view mirror [layers=main,chords,mirror,-contacts,-lengths,compare] [ask="IX = IY and IT = IZ. Which single reflection swaps both pairs and shows XT = YZ?"] [note="Let O be the circumcenter of AIC. Both O and I are equidistant from X,Y and from T,Z. Hence IO is the perpendicular bisector of each chord XY and TZ. Reflection in IO sends X to Y and T to Z, so XT = YZ."]
@view contacts [layers=main,-chords,-mirror,contacts,-lengths,-compare] [ask="XT = YZ settles one side of each perimeter. Mark contacts P,Q,R,S on AB,BC,CD,DA. How can we compare XP and YS?"] [note="IP ⟂ AB and IS ⟂ AD. The right triangles IPX and ISY have equal radii IP = IS and equal hypotenuses IX = IY. They give XP = YS. In precisely the same way, IT = IZ and IR = IQ give TR = ZQ."]
@view add [layers=main,-chords,-mirror,contacts,lengths,-compare] [ask="XP = YS and TR = ZQ. How do the equal tangent lengths at A and D rewrite XA + AD + DT?"] [note="Split AD at S. Tangents from the same point give AS = AP and SD = DR. Therefore XA + AD + DT = XA + AP + DR + DT = XP + RT. The specified extensions justify addition of lengths."]
@view finish [layers=main,-chords,-mirror,contacts,-lengths,compare] [ask="The first perimeter is XP + RT + XT. How does the second perimeter reduce to the same three lengths?"] [note="Write CD = CR + RD = CQ + SD. Hence CZ + CD + DY = ZQ + SY. Adding YZ gives ZQ + SY + YZ, equal term by term to RT + XP + XT."]
@view check [layers=main,-chords,mirror,-contacts,-lengths,compare] [ask="The sums agree. Would crossing sides change any step in this perimeter comparison?"] [note="A perimeter counts the four edge lengths in the stated order. The argument used only that order and the contact positions on the sides. It never needed either four-sided path to enclose a simple region."]
# Perimeters of two extended quadrilaterals

I = (0, 0)
w = circle(I, 3) [color=teal]
A = (-3, 7/2)
C = (15/4, -1)
a = tangent_from(A, w, orient(-)) [hidden]
d = tangent_from(A, w, orient(+)) [hidden]
b = tangent_from(C, w, orient(+)) [hidden]
c = tangent_from(C, w, orient(-)) [hidden]
B = intersect(a, b)
D = intersect(c, d)
q = polygon(A, B, C, D)
ω = circumcircle(A, I, C) [color=blue, label="ω"]
X = intersect(a, ω, other(A))
Z = intersect(b, ω, other(C))
Y = intersect(d, ω, other(A))
T = intersect(c, ω, other(C))
s_1 = segment(A, X) [color=gray]
s_2 = segment(C, Z) [color=gray]
s_3 = segment(D, Y) [color=gray]
s_4 = segment(D, T) [color=gray]
s_5 = segment(T, X) [color=purple, layers=compare]
s_6 = segment(Y, Z) [color=purple, layers=compare]

ix = segment(I, X) [color=orange, layers=chords]
iy = segment(I, Y) [color=orange, layers=chords]
it = segment(I, T) [color=teal, layers=chords]
iz = segment(I, Z) [color=teal, layers=chords]
ai = segment(A, I) [color=gray, dash=dashed, layers=chords]
ci = segment(C, I) [color=gray, dash=dashed, layers=chords]

O = circumcenter(A, I, C) [color=orange, layers=mirror]
mirror = line(I, O) [color=orange, dash=dashed, layers=mirror]

P = foot(I, A, B) [color=orange, layers=contacts]
Q = foot(I, B, C) [color=orange, layers=contacts]
R = foot(I, C, D) [color=orange, layers=contacts]
S = foot(I, D, A) [color=orange, layers=contacts]
ip = segment(I, P) [color=orange, layers=contacts]
iq = segment(I, Q) [color=orange, layers=contacts]
ir = segment(I, R) [color=orange, layers=contacts]
is = segment(I, S) [color=orange, layers=contacts]

xp = segment(X, P) [color=purple, width=2, layers=lengths]
tr = segment(T, R) [color=purple, width=2, layers=lengths]
