@version 2
@writeup "## ISL 2023 G7\n\nLet $ABC$ be an acute, scalene triangle with orthocentre $H$. Let $\\ell_a$ be the line through the reflection of $B$ with respect to $CH$ and the reflection of $C$ with respect to $BH$. Lines $\\ell_b$ and $\\ell_c$ are defined similarly. Suppose lines $\\ell_a$, $\\ell_b$, and $\\ell_c$ determine a triangle $\\mathcal{T}$.\n\nProve that the orthocentre of $\\mathcal{T}$, the circumcentre of $\\mathcal{T}$ and $H$ are collinear.\n"
@title "ISL 2023 G7 · Six reflections and a circle of constant ratio"
@layer all [visible=true]
@layer vertex [visible=true]
@layer reflected [visible=true]
@layer local [visible=false]
@layer pairs [visible=false]
@layer join [visible=false]
@layer circle [visible=false]
@layer others [visible=true]
@layer centres [visible=false]
@layer radii [visible=false]
@layer final [visible=false]
@view index [layers=main,all,vertex,reflected,-local,-pairs,-join,-circle,others,-centres,-radii,-final] [ask="Call the new triangle XYZ with X opposite the blue line. The two reflected copies of A are A₂ and A₃. What is their distance from H?"] [note="Both mirrors pass through H, so HA₂ = HA₃ = HA. Try to put the new vertex X on this same circle. This would allow us to replace distances from H to old vertices by distances to new ones."]
@view feet [layers=main,-all,-vertex,reflected,local,-pairs,-join,-circle,-others,-centres,-radii,-final] [ask="HA₂ = HA₃ = HA. Why is triangle AA₃A₂ a reversed copy of ABC up to scale?"] [note="A₃ is the reflection of A in BH. Since BH ⟂ AC, A₃ lies on ray AC at twice the projection of AB onto AC. Thus AA₃ = 2AB cos A. Likewise A₂ lies on ray AB with AA₂ = 2AC cos A. Use SAS."]
@view match [layers=main,-all,-vertex,reflected,local,pairs,-join,-circle,-others,-centres,-radii,-final] [ask="AA₃A₂ reverses ABC. Reflect ABC in AH to get AB₃C₂. Which direct similarity links the two reversed copies?"] [note="Reflect ABC across AH to get AB₃C₂. Both triangles reverse the orientation of ABC, so a rotation and scaling about A sends A₃ to B₃ and A₂ to C₂. Their joining lines meet at X."]
@view turn [layers=main,-all,vertex,reflected,local,pairs,join,-circle,-others,-centres,-radii,-final] [ask="The same rotation and scale send A₃ to B₃ and A₂ to C₂. Why is ∠A₂XA₃ = ∠A₂AA₃ modulo 180°?"] [note="For a direct similarity about A, each joining vector from a point to its image is obtained from the radius vector by one fixed rotation and scale. In complex coordinates with A at zero it is (k − 1)z when the image is kz. The turn between the two joining lines therefore equals the turn between the radii."]
@view repeat [layers=main,all,vertex,reflected,-local,-pairs,-join,circle,others,-centres,-radii,-final] [ask="Now A, A₂, X, A₃ are cyclic about H, so HX = HA. What do we get by cycling the letters?"] [note="Likewise HY = HB and HZ = HC. Also ∠ZXY = ∠A₂XA₃ = ∠BAC, the reverse of ∠CAB, modulo 180°. Repeating at Y and Z shows XYZ is oppositely similar to ABC. In an accidental coincidence of labelled points use the joining-line directions, or a limit of nearby triangles."]
@view scale [layers=main,-all,vertex,-reflected,-local,-pairs,-join,-circle,others,centres,radii,-final] [ask="XYZ is oppositely similar to ABC. For its orthocentre K and scale λ relative to ABC, what are KX/HX, KY/HY and KZ/HZ?"] [note="Similarity takes orthocentres to orthocentres. Thus KX = λHA = λHX. The other two ratios are λ too. Ask for the locus of points W satisfying WK = λWH."]
@view locus [layers=main,-all,vertex,-reflected,-local,-pairs,-join,-circle,others,centres,-radii,final] [ask="All three ratios equal λ. For λ ≠ 1, what is the locus WK = λWH? Why must the circumcentre O of XYZ lie on HK?"] [note="For λ ≠ 1, squaring WK = λWH and completing the square gives a circle with centre (K − λ²H)/(1 − λ²) in vector notation. Since X, Y, Z are noncollinear, this centre is O. It is an affine combination of K and H, so lies on HK."]
@view exception [layers=main,-all,vertex,-reflected,-local,-pairs,-join,-circle,others,centres,radii,final] [ask="For λ ≠ 1, the locus is a circle centred on HK. If λ = 1, how does the assumption that XYZ is a triangle settle the case?"] [note="If H and K were distinct, X, Y, Z would all lie on their perpendicular bisector, which is impossible. Hence K = H and the collinearity is automatic."]
# A triangle formed by six reflections

A = (-0.85, 5)
B = (-4, 0)
C = (4, 0)
abc = polygon(A, B, C)
H = orthocenter(A, B, C)
s_1 = segment(A, H) [color=gray, dash=dashed, layers=reflected]
s_2 = segment(B, H) [color=gray, dash=dashed, layers=reflected]
s_3 = segment(C, H) [color=gray, dash=dashed, layers=reflected]
B_1 = reflect(B, line(C, H)) [color=blue, layers=all]
C_1 = reflect(C, line(B, H)) [color=blue, layers=all]
C_2 = reflect(C, line(A, H)) [color=teal, layers=reflected]
A_2 = reflect(A, line(C, H)) [color=teal, layers=reflected]
A_3 = reflect(A, line(B, H)) [color=purple, layers=reflected]
B_3 = reflect(B, line(A, H)) [color=purple, layers=reflected]
l_a = line(B_1, C_1) [color=blue, layers=all]
l_b = line(C_2, A_2) [color=teal, layers=all]
l_c = line(A_3, B_3) [color=purple, layers=all]
X = intersect(l_b, l_c) [label_angle=60, label_dist=7, layers=vertex]
Y = intersect(l_c, l_a) [layers=others]
Z = intersect(l_a, l_b) [layers=others]
O = circumcenter(X, Y, Z) [layers=centres]
K = orthocenter(X, Y, Z) [layers=centres]

aa = segment(A, A_3) [color=orange, layers=local]
ab = segment(A, A_2) [color=orange, layers=local]
side = segment(A_2, A_3) [color=orange, layers=local]

ar = segment(A, B_3) [color=blue, layers=pairs]
asq = segment(A, C_2) [color=blue, layers=pairs]
sq = segment(B_3, C_2) [color=blue, layers=pairs]

p = line(A_3, B_3) [color=purple, layers=join]
q = line(A_2, C_2) [color=teal, layers=join]

w = circle(H, A) [color=orange, layers=circle]

newTri = polygon(X, Y, Z) [color=blue, layers=centres]

kx = segment(K, X) [color=teal, layers=radii]
ky = segment(K, Y) [color=teal, layers=radii]
kz = segment(K, Z) [color=teal, layers=radii]
hx = segment(H, X) [color=orange, layers=radii]
hy = segment(H, Y) [color=orange, layers=radii]
hz = segment(H, Z) [color=orange, layers=radii]

f = circumcircle(X, Y, Z) [color=orange, layers=final]
ko = line(K, O) [color=purple, layers=final]
