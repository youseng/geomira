@version 2
@writeup "## ISL 2010 G6\n\nThe vertices $X$, $Y$, $Z$ of an equilateral triangle $XYZ$ lie respectively on the sides $BC$, $CA$, $AB$ of an acute-angled triangle $ABC$.\n\nProve that the incenter of triangle $ABC$ lies inside triangle $XYZ$.\n"
@title "ISL 2010 G6 · Can the centre escape the smaller incircle?"
@layer radii [visible=false]
@layer feet [visible=false]
@layer contacts [visible=false]
@layer strip [visible=false]
@layer join [visible=false]
@view read [layers=main,-radii,-feet,-contacts,-strip,-join] [ask="Let O and r be the centre and inradius of XYZ. Can we prove something stronger by comparing OI with r?"] [note="If OI < r then I lies inside the incircle of XYZ. This gives a margin to all three sides at once. The circumradius of an equilateral triangle is 2r, a second natural scale."]
@view annulus [layers=main,radii,-feet,-contacts,-strip,-join] [ask="How far can O be from any of the three sidelines of ABC? Give a lower bound using the small disk and an upper bound using X, Y or Z."] [note="The whole disk of radius r fits inside ABC, so each distance is at least r. Each sideline contains a vertex of XYZ exactly 2r from O, so the distance to it is at most 2r. The three distances differ by at most r."]
@view project [layers=main,-radii,feet,-contacts,-strip,-join] [ask="The three distances from I are equal. As we move from I to O, which three projections measure the changes in distance?"] [note="Use the three outward unit normals, pointing from I to the touch points U,V,W of the big incircle. Distance to a side decreases by the dot product of IO with its outward normal. Only the differences matter, so the common inradius disappears."]
@view width [layers=main,-radii,feet,contacts,-strip,-join] [ask="If the big inradius is R, the spread of the three projections is OI/R times the width of UVW in the IO direction. How small can that width be?"] [note="Assume O ≠ I. Project the three contact points onto a line parallel to IO. The difference of the extreme coordinates is the width. In any triangle that width is at least its shortest altitude. Can you prove this by cutting the triangle in two?"]
@view cut [layers=main,-radii,feet,contacts,strip,-join] [ask="Through the middle projected vertex draw a perpendicular to IO to hit the opposite side. Express twice the area using this cut and the width."] [note="Call the length of this cut d. The two heights to it add to the width, so twice the area equals d times the width. Since d is at most the longest side, the width is at least the shortest altitude. This remains true if two projections coincide."]
@view acute [layers=main,-radii,feet,contacts,-strip,-join] [ask="Why does acuteness of ABC make every chord UV, VW, WU longer than √2 R? How does that bound each altitude?"] [note="The minor angles between successive radii to contact points are the supplements of the vertex angles of ABC. Each exceeds 90°. Thus each chord exceeds √2 R. An altitude of UVW equals the product of its two adjacent sides divided by 2R, by the extended sine rule. Every altitude exceeds R."]
@view finish [layers=main,radii,-feet,-contacts,-strip,join] [ask="The spread is at most r but strictly larger than OI when O ≠ I. Where does I lie? Which part used the word “equilateral”?"] [note="We have OI < r even when O = I. Hence I is inside the smaller incircle. The exact factor 2 between the circumradius and inradius of XYZ gave the initial band of width r. Acuteness gave the strict final bound."]
# An inscribed equilateral triangle and the incentre

A = (-3, 10)
B = (-4, 0)
C = (4, 0)
abc = polygon(A, B, C)
X = on(segment(B, C), 0.79)
Y = intersect(segment(C, A), rotate(line(A, B), X, -60))
Z = rotate(Y, X, 60)
q = polygon(X, Y, Z) [color=teal]
I = incenter(A, B, C)
U = foot(I, B, C) [layers=feet]
V = foot(I, C, A) [layers=feet]
W = foot(I, A, B) [layers=feet]

O = circumcenter(X, Y, Z) [layers=radii]
little = incircle(X, Y, Z) [color=orange, layers=radii]
outer = circumcircle(X, Y, Z) [color=orange, dash=dashed, layers=radii]
ox = segment(O, X) [color=purple, layers=radii]
oy = segment(O, Y) [color=purple, layers=radii]
oz = segment(O, Z) [color=purple, layers=radii]

big = incircle(A, B, C) [color=purple, dash=dashed, layers=feet]
iu = segment(I, U) [color=purple, layers=feet]
iv = segment(I, V) [color=purple, layers=feet]
iw = segment(I, W) [color=purple, layers=feet]

uvw = polygon(U, V, W) [color=orange, layers=contacts]
io = line(I, O) [color=blue, layers=contacts]

pu = perp(U, line(I, O)) [color=gray, dash=dashed, layers=strip]
pv = perp(V, line(I, O)) [color=gray, dash=dashed, layers=strip]
pw = perp(W, line(I, O)) [color=gray, dash=dashed, layers=strip]

join = segment(I, O) [color=purple, layers=join]

claim OX = OY
claim OY = OZ
claim IU = IV
claim IV = IW
