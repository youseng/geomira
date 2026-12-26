@version 2
@writeup "## ISL 2007 G5\n\nLet $ABC$ be a fixed triangle, and let $A_1$, $B_1$, $C_1$ be the midpoints of sides $BC$, $CA$, $AB$, respectively. Let $P$ be a variable point on the circumcircle. Let lines $PA_1$, $PB_1$, $PC_1$ meet the circumcircle again at $A'$, $B'$, $C'$ respectively. Assume that the points $A$, $B$, $C$, $A'$, $B'$, $C'$ are distinct, and lines $AA'$, $BB'$, $CC'$ form a triangle.\n\nProve that the area of this triangle does not depend on $P$.\n"
@title "ISL 2007 G5 · Pinning each vertex to a fixed midline"
@layer original [visible=true]
@layer one [visible=false]
@layer all [visible=false]
@layer left [visible=false]
@layer right [visible=false]
@layer areas [visible=false]
@view pascal [layers=main,original,-one,-all,-left,-right,-areas] [ask="Let X = BB′ ∩ CC′, Y = CC′ ∩ AA′, Z = AA′ ∩ BB′. Which three meetings of opposite sides arise from hexagon A,B,C,C′,P,A′?"] [note="AB meets C′P at C₁, BC meets PA′ at A₁, and CC′ meets A′A at Y. Since the six vertices lie on one circle, Pascal’s theorem puts these intersections on one line."]
@view cycle [layers=main,original,one,-all,-left,-right,-areas] [ask="Pascal puts Y on C₁A₁, parallel to AC. What are the corresponding fixed lines for X and Z?"] [note="Replace A, B, C cyclically. We find X on B₁C₁ parallel to BC and Z on A₁B₁ parallel to AB. The moving vertices now have fixed height above the appropriate sides. Compare the area of XYZ with ABZ."]
@view product [layers=main,-original,-one,all,-left,-right,-areas] [ask="X lies on B₁C₁ and Z on A₁B₁. With B on ZX and A on ZY, which product of lengths would give area XYZ = area ABZ?"] [note="The angles XZY and BZA have the same sine, even if one ray points the other way. The area formula asks for ZX · ZY = ZB · ZA. We can try to write both ZY/ZA and ZB/ZX using the midpoints."]
@view left [layers=main,-original,-one,all,left,-right,-areas] [ask="We want ZY/ZA = ZB/ZX. Use YA₁ ∥ AB₁. How does triangle ZYA₁ compare with ZAB₁?"] [note="The two corresponding pairs of sides at Z are collinear, and the other sides are parallel. Thus the triangles are similar, giving ZY/ZA = ZA₁/ZB₁."]
@view right [layers=main,-original,-one,all,-left,right,-areas] [ask="Now ZY/ZA = ZA₁/ZB₁. Where can we find that same ratio on line ZB?"] [note="BA₁ ∥ XB₁ gives similar triangles ZBA₁ and ZXB₁. Hence ZB/ZX = ZA₁/ZB₁ too. The denominators are nonzero. For instance Z = B₁ would force A′ = C. This gives exactly the required product."]
@view height [layers=main,-original,-one,-all,-left,-right,areas] [ask="Thus area XYZ = area ABZ. Since Z stays on the midline parallel to AB, what fraction of area ABC is this?"] [note="The midline A₁B₁ is at half the altitude from C to AB. Both triangles have base AB, so area ABZ is half of area ABC. It has no dependence on P."]
@view check [layers=main,-original,-one,all,-left,-right,-areas] [ask="The constant is half the area of ABC. Why does it still work when Z is outside the segment A₁B₁?"] [note="The entire line has the same perpendicular distance from AB. Similarities used positive length ratios, and reversing directions at Z leaves the sine of the included angle unchanged."]
# Three chords through side midpoints

A = (-1, 6)
B = (-4, 0)
C = (4, 0)
abc = polygon(A, B, C)
A_1 = midpoint(B, C) [label_angle=210, label_dist=11]
B_1 = midpoint(C, A)
C_1 = midpoint(A, B)
w = circumcircle(A, B, C) [color=gray, layers=original]
P = on(w, 265) [layers=original]
A' = intersect(line(P, A_1), w, other(P)) [layers=original]
B' = intersect(line(P, B_1), w, other(P)) [layers=original]
C' = intersect(line(P, C_1), w, other(P)) [layers=original]
s_1 = segment(P, A') [color=gray, dash=dashed, layers=original]
s_2 = segment(P, B') [color=gray, dash=dashed, layers=original]
s_3 = segment(P, C') [color=gray, dash=dashed, layers=original]
a = line(A, A') [color=blue, layers=original]
b = line(B, B') [color=blue, layers=original]
c = line(C, C') [color=blue, layers=original]
X = intersect(b, c)
Y = intersect(c, a)
Z = intersect(a, b)
q = polygon(X, Y, Z) [color=teal]

ac = line(A_1, C_1) [color=orange, layers=one]
ay = segment(A_1, Y) [color=orange, layers=one]

yline = line(A_1, C_1) [color=orange, layers=all]
xline = line(B_1, C_1) [color=orange, layers=all]
zline = line(A_1, B_1) [color=orange, layers=all]

zya = polygon(Z, Y, A_1) [color=teal, layers=left]
zab = polygon(Z, A, B_1) [color=purple, layers=left]

zba = polygon(Z, B, A_1) [color=teal, layers=right]
zxb = polygon(Z, X, B_1) [color=purple, layers=right]

abz = polygon(A, B, Z) [color=orange, layers=areas]
zz = segment(Z, foot(Z, A, B)) [color=purple, layers=areas]
extA = segment(A, foot(Z, A, B)) [color=gray, dash=dashed, layers=areas]
rightZ = mark_right(Z, foot(Z, A, B), B) [layers=areas]
rightC = mark_right(C, foot(C, A, B), B) [layers=areas]
cc = segment(C, foot(C, A, B)) [color=purple, layers=areas]
ab1 = line(A_1, B_1) [color=gray, dash=dashed, layers=areas]
