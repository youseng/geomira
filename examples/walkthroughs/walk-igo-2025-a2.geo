@version 2
@writeup "## IGO 2025 Advanced P2\n\nQuadrilateral $ABCD$ is inscribed in a circle $\\omega$. Distinct points $X,Y$ lie on the rays $DB,CA$ such that $DA=DX, CB=CY$. Lines $AX,BY$ intersect the side $CD$ at points $P,Q$ respectively. Prove that the radical axis of the two circumcircles of triangles $APC,BQD$ and the perpendicular bisector of side $AB$ intersect at a point on $\\omega$.\n"
@title "IGO 2025 Advanced P2 · Finding a point with two tangent powers"
@layer point [visible=false]
@layer lines [visible=false]
@layer first [visible=false]
@layer second [visible=false]
@layer result [visible=false]
@view start [layers=main,-point,-lines,-first,-second,-result] [ask="The perpendicular bisector of AB cuts ω twice. Which arc midpoint is linked to the isosceles triangles ADX and BCY?"] [note="Call the midpoint of the arc through C,D point T. The other midpoint lies on the internal angle bisectors of ∠BCA and ∠ADB. Its antipode T lies on their external bisectors, by a right angle in a semicircle."]
@view midpoint [layers=main,point,lines,-first,-second,-result] [ask="Since CB = CY, where does BY point relative to CT? What is the corresponding relation at D?"] [note="The internal bisector at C in isosceles triangle BCY is perpendicular to its base BY. Hence BY ∥ CT. At D the same reasoning with DA = DX gives AX ∥ DT. A coincidence T = C or D would force Y = A or X = B, contrary to the given side intersections."]
@view first [layers=main,point,lines,first,-second,-result] [ask="Use BQ ∥ CT. Why is the turn from TB to BQ exactly the tangent–chord angle at B on (BQD)?"] [note="Modulo 180°, the turn from TB to BQ equals that from TB to TC, which is ∠BTC = ∠BDC = ∠BDQ. By the converse tangent–chord theorem TB is tangent at B to the circle through B,Q,D."]
@view second [layers=main,point,lines,-first,second,-result] [ask="Similarly AP ∥ DT. Which angle identifies TA as a tangent to (APC)?"] [note="The turn from TA to AP is ∠ATD, equal to ∠ACD = ∠ACP. The same converse shows that TA is tangent at A to the circle through A,P,C."]
@view power [layers=main,point,-lines,first,second,-result] [ask="The two powers at T are TA² and TB². What does the choice of T give us?"] [note="T lies on the perpendicular bisector of AB, so these powers coincide. This puts T on the radical axis, as required, and its definition put it on ω."]
@view check [layers=main,point,-lines,first,second,result] [ask="Why did the antipode of the internal bisector point matter?"] [note="We needed lines parallel to the bases of two isosceles triangles. At C and D the internal bisectors are perpendicular to those bases, so the external bisectors provide exactly the needed directions."]
# A radical axis and a perpendicular bisector

O = (0, 0) [hidden]
ω = circle(O, 5) [color=gray, label="ω"]
A = on(ω, 2)
B = on(ω, 116)
C = on(ω, 156)
D = on(ω, 306)
q = polygon(A, B, C, D)
X = intersect(ray(D, B), circle(D, A), along(+)) [label_angle=340, label_dist=15]
Y = intersect(ray(C, A), circle(C, B), along(+)) [label_angle=50, label_dist=12]
db = segment(D, B) [color=gray]
ca = segment(C, A) [color=gray]
P = intersect(line(A, X), segment(C, D))
Q = intersect(line(B, Y), segment(C, D)) [label_angle=255]
ap = segment(A, P) [color=blue]
bq = segment(B, Q) [color=teal]
u = circumcircle(A, P, C) [color=blue]
v = circumcircle(B, Q, D) [color=teal]
h = radical_axis(u, v) [color=purple, layers=result]
g = perp_bisector(A, B) [color=gray, dash=dashed]
T = intersect(ω, g, same_side(C, line(A, B))) [color=purple, layers=point]

ct = segment(C, T) [color=orange, layers=lines]
dt = segment(D, T) [color=orange, layers=lines]

tb = segment(T, B) [color=teal, width=2, layers=first]

ta = segment(T, A) [color=blue, width=2, layers=second]
