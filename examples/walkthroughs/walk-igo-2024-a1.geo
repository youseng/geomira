@version 2
@writeup "## IGO 2024 Advanced P1\n\nAn equilateral triangle is split into $4$ triangles with equal area; three congruent triangles $\\bigtriangleup ABX,\\bigtriangleup BCY, \\bigtriangleup CAZ$, and a smaller equilateral triangle $\\bigtriangleup XYZ$, as shown. Prove that the points $X, Y, Z$ lie on the incircle of triangle $\\bigtriangleup ABC$.\n"
@title "IGO 2024 Advanced P1 · Why the two triangles share a center"
@layer long [visible=false]
@layer short [visible=false]
@layer center [visible=false]
@layer spokes [visible=false]
@layer answer [visible=false]
@view start [layers=main,-long,-short,-center,-spokes,-answer] [ask="Compare the areas of the two equilateral triangles. What is the ratio of their side lengths?"] [note="XYZ has one quarter the area of ABC. Areas of similar figures scale as the square of a length, so XY = AB/2. Their circumradii also have ratio 1 to 2. The missing link is their centers."]
@view sides [layers=main,long,-short,-center,-spokes,-answer] [ask="From the drawing B,Y,X are in order. Likewise C,Z,Y and A,X,Z. Which legs of the three congruent triangles must agree?"] [note="Remove the three equal base lengths AB, BC and CA from the congruent side lists. Each pair of remaining lengths is the same. Since BX > BY, BX is the longer length and BY the shorter one. The other two strict comparisons give BX = CY = AZ and AX = BY = CZ."]
@view turn [layers=main,-long,short,center,-spokes,-answer] [ask="Let O be the center of ABC. Why does the 120° rotation taking A to B and B to C also take X to Y?"] [note="The image of X has distances AX and BX from B and C. Y has exactly these distances. The rotation preserves the interior of ABC, so among the two mirror choices relative to BC it must give Y. The same reasoning takes Y to Z."]
@view radius [layers=main,-long,-short,center,spokes,-answer] [ask="Thus O is also the circumcenter of XYZ. Why is its radius half of OA exactly the inradius of ABC?"] [note="Let D be the midpoint of BC. The common center of an equilateral triangle is its centroid and incenter. It divides altitude AD with AO = 2OD. Thus OX = OY = OZ = OA/2 = OD."]
@view check [layers=main,-long,-short,center,spokes,answer] [ask="Which hypothesis determined the center, and which determined the radius?"] [note="Congruence with the indicated side orders forces the rotation and common center. The equal-area partition supplies the factor 1/2, placing the three vertices on the incircle."]
# An equilateral triangle cut into four equal areas

B = (-4, 0)
C = (4, 0)
A = rotate(C, B, 60)
abc = polygon(A, B, C)
O = centroid(A, B, C) [color=purple, layers=center]
Y = divide(divide(B, C, (3 - sqrt(5)) / 6), A, 1/4)
X = rotate(Y, O, -120) [label_angle=150, label_dist=11]
Z = rotate(Y, O, 120)
ax = segment(A, X)
by = segment(B, Y)
cz = segment(C, Z)
xyz = polygon(X, Y, Z) [color=blue]
u = incircle(A, B, C) [color=teal, dash=dashed, layers=answer]

bx = segment(B, X) [color=orange, width=3, layers=long]
cy = segment(C, Y) [color=orange, width=3, layers=long]
az = segment(A, Z) [color=orange, width=3, layers=long]

ax1 = segment(A, X) [color=teal, width=3, layers=short]
by1 = segment(B, Y) [color=teal, width=3, layers=short]
cz1 = segment(C, Z) [color=teal, width=3, layers=short]

D = midpoint(B, C) [color=teal, layers=spokes]
ad = segment(A, D) [color=gray, layers=spokes]
ox = segment(O, X) [color=purple, layers=spokes]
oy = segment(O, Y) [color=purple, layers=spokes]
oz = segment(O, Z) [color=purple, layers=spokes]
od = segment(O, D) [color=teal, width=2, layers=spokes]
