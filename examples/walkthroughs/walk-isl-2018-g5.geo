@version 2
@writeup "## ISL 2018 G5\n\nLet $ABC$ be a triangle with circumcircle $\\omega$ and incentre $I$. A line $\\ell$ intersects the lines $AI$, $BI$, and $CI$ at points $D$, $E$, and $F$, respectively, distinct from the points $A$, $B$, $C$, and $I$. The perpendicular bisectors $x$, $y$, and $z$ of the segments $AD$, $BE$, and $CF$, respectively determine a triangle $\\Theta$.\n\nShow that the circumcircle of the triangle $\\Theta$ is tangent to $\\omega$.\n"
@title "ISL 2018 G5 · Reflect the transversal three times"
@layer model [visible=false]
@layer reflections [visible=false]
@layer dirs [visible=false]
@layer aux [visible=false]
@layer goal [visible=false]
@view read [layers=main,-model,-reflections,-dirs,-aux,-goal] [ask="If D, E, F came very close to I, which three familiar points would replace the corners X, Y, Z of the purple triangle?"] [note="Use X = y ∩ z, Y = z ∩ x and Z = x ∩ y. Look at the limiting perpendicular bisectors of AI, BI and CI. The midpoint of arc BC away from A is equidistant from B, I and C. So try the second intersections of the three bisectors of the angles with ω."]
@view model [layers=main,model,-reflections,-dirs,-aux,-goal] [ask="Call the arc midpoints U, V, W, starting with arc BC. Why is UV parallel to XY? What would prove tangency by dilation?"] [note="The arc-midpoint lemma gives UC = UI and VC = VI. For example ∠UBI = B/2 + A/2 = ∠BIU by the exterior angle at I. Hence UV is the perpendicular bisector of CI, parallel to z. Similarly for the other pairs. Seek a centre of dilation on ω."]
@view reflect [layers=main,-model,reflections,-dirs,-aux,-goal] [ask="Reflect ℓ in x, y, z. Which vertices of ABC do the images contain? How big is the angle between the images through B and C?"] [note="Each reflection sends D, E or F to A, B or C. Use directed line angles modulo 180°. The angle from the second image to the third equals twice (y,z) = twice (BI,CI) = (AB,AC). So their intersection T lies on ω."]
@view point [layers=main,-model,reflections,dirs,-aux,-goal] [ask="Cycling the same argument makes all three images pass through T on ω. Reflect T back in y and z to R and S. Where are they?"] [note="Each image through B meets ω again at one point, so the pairwise intersections agree. The inverse reflections put R and S on ℓ. Now y and z bisect TR and TS perpendicularly. Thus X, their intersection, is the circumcentre of TRS."]
@view centre [layers=main,-model,-reflections,dirs,aux,-goal] [ask="X is the centre of TRS. How can the tangent at T to this small circle express (TR, TX)?"] [note="Use the tangent–chord theorem in TRS. The tangent is perpendicular to TX. Hence (TR,TX) = 90° + (SR,ST) = 90° + (ℓ,CI). Also (TB,TR) = (BI,ℓ) since y reflects ℓ to TB and TR ∥ BI."]
@view cancel [layers=main,model,-reflections,dirs,aux,-goal] [ask="Adding gives (TB,TX) = 90° + (BI,CI) = (BA,AI). Where does the line TX meet ω again?"] [note="The last angle equals (BA,AU), also (TB,TU) because A,B,T,U lie on ω. Thus X lies on TU. The cyclic versions put Y on TV and Z on TW."]
@view finish [layers=main,model,-reflections,dirs,-aux,goal] [ask="The corresponding sides are parallel and the joins meet at T on ω. Which line must both circumcircles share there?"] [note="The dilation about T carrying UVW to XYZ sends the tangent to ω at T to itself. It cannot be the identity, since x differs from the perpendicular bisector of AI. If an auxiliary point coincides, perturb ℓ and take the limit for nondegenerate triangles. The side parallels and the same tangency relation persist."]
# A transversal of the three angle bisectors

A = (1, 6)
B = (-4, 0)
C = (4, 0)
abc = polygon(A, B, C)
I = incenter(A, B, C)
ω = circumcircle(A, B, C) [color=blue, label="ω"]
D = on(line(A, I), 3/5)
E = on(line(B, I), -1/2)
m = line(D, E) [color=gray]
F = intersect(m, line(C, I))
s_1 = segment(A, D) [color=gray, dash=dashed]
s_2 = segment(B, E) [color=gray, dash=dashed]
s_3 = segment(C, F) [color=gray, dash=dashed]
s_4 = segment(A, I) [color=gray, dash=dashed]
s_5 = segment(B, I) [color=gray, dash=dashed]
s_6 = segment(C, I) [color=gray, dash=dashed]
x = perp_bisector(A, D) [color=teal]
y = perp_bisector(B, E) [color=teal]
z = perp_bisector(C, F) [color=teal]
X = intersect(y, z)
Y = intersect(z, x)
Z = intersect(x, y)
u = circumcircle(X, Y, Z) [color=purple]

U = intersect(line(A, I), ω, other(A)) [layers=model]
V = intersect(line(B, I), ω, other(B)) [layers=model]
W = intersect(line(C, I), ω, other(C)) [layers=model]
green = polygon(U, V, W) [color=orange, layers=model]
small = polygon(X, Y, Z) [color=purple, layers=model]

ra = reflect(m, x) [color=blue, dash=dashed, layers=reflections]
rb = reflect(m, y) [color=orange, dash=dashed, layers=reflections]
rc = reflect(m, z) [color=purple, dash=dashed, layers=reflections]

T = intersect(rb, rc) [color=red, layers=dirs]
tb = segment(T, B) [color=orange, layers=dirs]
tc = segment(T, C) [color=purple, layers=dirs]

R = reflect(T, y) [layers=aux]
S = reflect(T, z) [layers=aux]
ts = segment(T, S) [color=orange, layers=aux]
tr = segment(T, R) [color=orange, layers=aux]
xt = segment(T, X) [color=red, layers=aux]
little = circle(X, T) [color=orange, dash=dashed, layers=aux]

j1 = line(X, U) [color=red, dash=dashed, layers=goal]
j2 = line(Y, V) [color=red, dash=dashed, layers=goal]
j3 = line(Z, W) [color=red, dash=dashed, layers=goal]

claim on(T, ω)
claim on(T, u)
claim collinear(X, U, T)
claim collinear(Y, V, T)
claim collinear(Z, W, T)
claim tangent(u, ω)
