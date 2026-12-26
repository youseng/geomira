@version 2
@writeup "## IMO 2021 P4\n\nLet $\\Gamma$ be a circle with centre $I$, and $ABCD$ a convex quadrilateral such that each of the segments $AB$, $BC$, $CD$ and $DA$ is tangent to $\\Gamma$. Let $\\Omega$ be the circumcircle of the triangle $AIC$. The extension of $BA$ beyond $A$ meets $\\Omega$ at $X$, and the extension of $BC$ beyond $C$ meets $\\Omega$ at $Z$. The extensions of $AD$ and $CD$ beyond $D$ meet $\\Omega$ at $Y$ and $T$, respectively.\n\nProve that\n\n$$\n\\begin{aligned}\n&AD+DT+TX+XA\\\\\n&\\quad=CD+DY+YZ+ZC.\n\\end{aligned}\n$$\n"
@title "IMO 2021 P4 · Reflecting chords to compare perimeters"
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
# Two equal perimeters

I = (0, 0)
Γ = circle(I, 3) [color=teal, label="Γ", label_angle=225, label_dist=12]
A = (-3, 7/2)
C = (15/4, -1)
a = tangent_from(A, Γ, orient(-)) [hidden]
d = tangent_from(A, Γ, orient(+)) [hidden]
b = tangent_from(C, Γ, orient(+)) [hidden]
c = tangent_from(C, Γ, orient(-)) [hidden]
B = intersect(a, b)
D = intersect(c, d)
q = polygon(A, B, C, D)
Ω = circumcircle(A, I, C) [color=blue, label="Ω"]
X = intersect(a, Ω, other(A))
Z = intersect(b, Ω, other(C))
Y = intersect(d, Ω, other(A))
T = intersect(c, Ω, other(C))
ax = segment(A, X) [color=gray]
cz = segment(C, Z) [color=gray]
dy = segment(D, Y) [color=gray]
dt = segment(D, T) [color=gray]
tx = segment(T, X) [color=purple, layers=compare]
yz = segment(Y, Z) [color=purple, layers=compare]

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
