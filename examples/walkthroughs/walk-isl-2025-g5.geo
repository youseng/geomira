@version 2
@writeup "## ISL 2025 G5\n\nLet $ABCD$ be a convex quadrilateral with $\\angle ADC>90^\\circ$. Suppose that points $X$ and $Y$ lie on diagonal $AC$ such that $\\angle ADX=\\angle YDC=90^\\circ,\\angle CAD=\\angle CBX$, and $\\angle DCA=\\angle YBA$. Let $O$ be the circumcentre of triangle $BXY$. Suppose point $R\\ne O$ lies on the perpendicular bisector of $AC$ such that lines $OR$ and $AC$ are parallel.\n\nProve that line $RO$ bisects angle $\\angle DRB$.\n"
@title "ISL 2025 G5 · Transporting a diameter by dilation"
@layer points [visible=false]
@layer box [visible=false]
@layer pair [visible=false]
@layer diam [visible=false]
@layer center [visible=false]
@layer transport [visible=false]
@layer spine [visible=false]
@layer result [visible=false]
@view extension [layers=main,-points,-box,-pair,-diam,-center,-transport,-spine,-result] [ask="The right angles at D involve the same diagonal. Where do the lines DX and DY meet the circle through A, C, D again?"] [note="Use the converse of Thales’ theorem. Their second points U and V are the antipodes of A and C respectively. The two diameters form rectangle AVUC. Since ∠ADC is obtuse, the center is on B’s side of AC, so U and V are there too."]
@view order [layers=main,points,box,-pair,-diam,-center,-transport,-spine,-result] [ask="AVUC is a rectangle. Why is the order A,Y,X,C, and how do the angle conditions at B give two more circles?"] [note="Let D project to K on AC. The base angles are acute and DK² < AK·KC by the obtuse angle at D. Right triangles give KX = DK²/AK toward C and KY = DK²/KC toward A. Hence A,Y,X,C lie in that order. Now ∠CUX = ∠CUD = ∠CAD = ∠CBX, and ∠YVA = ∠DVA = ∠DCA = ∠YBA. Since B,U,V lie on the same side of AC, this gives C,U,B,X and A,V,B,Y cyclic."]
@view diameters [layers=main,points,box,pair,-diam,-center,-transport,-spine,-result] [ask="CUBX and AVBY are cyclic. Which diameters give two perpendicularities at B?"] [note="The rectangle makes ∠UCX and ∠VAY right angles. Thus UX and VY are diameters, giving BU ⟂ BX and BV ⟂ BY. B cannot equal U or V since the other new circle would then coincide with (ACD) and contain a third point on AC."]
@view antipode [layers=main,points,box,-pair,diam,-center,-transport,-spine,-result] [ask="BU ⟂ BX and BV ⟂ BY. Take the antipode B₁ of B on (BXY). Which sides of B₁XY are parallel to BU and BV?"] [note="First, B₁ cannot be X. Otherwise BY ⟂ XY forces BV ∥ XY, hence BU ∥ XY as well, making BX and BY parallel. Likewise B₁ ≠ Y. Now B₁X is perpendicular to BX and B₁Y to BY by the diameter BB₁. Thus B₁X ∥ BU and B₁Y ∥ BV. Also XY ∥ UV. The intersection of XU and YV now suggests a dilation centered at D."]
@view dilate [layers=main,points,box,-pair,diam,center,transport,-spine,-result] [ask="Dilation at D takes X,Y to U,V with factor k = UV/XY > 1. Where does it send B₁ and the center O?"] [note="The images of XB₁ and YB₁ are the lines UB and VB, which meet at B, so B₁ maps to B. Its circumcenter O maps to W, the center of (BUV). As UV is parallel and equal to AC in the rectangle, W lies on the perpendicular bisector of AC, the same line as R. Hence RW ⟂ RO."]
@view vectors [layers=main,points,-box,-pair,-diam,center,transport,spine,-result] [ask="Set R as origin and write o,w,d,b for the position vectors of O,W,D,B. How do W and B encode the dilation?"] [note="From W = D + k(O−D) we obtain (k−1)d = ko−w. Since B₁ is the antipode of B, the vector from O to B₁ is o−b. Its image vector from W to B is b−w = k(o−b). Thus (k+1)b = ko+w. The dilation also places D,O,B,W on one line. R differs from W, since otherwise diagonal DB would be parallel to AC."]
@view mirror [layers=main,-points,-box,-pair,-diam,center,-transport,spine,result] [ask="(k−1)d = ko−w and (k+1)b = ko+w. What does reflecting in RO do to these two vectors?"] [note="Because o is perpendicular to w, reflection in RO fixes ko and reverses w. It exchanges the two scaled vectors. The positive coefficients put their endpoints on the rays RD and RB, respectively. Their sum 2ko points along RO, which is therefore the internal bisector of ∠DRB."]
@view test [layers=main,-points,-box,-pair,-diam,-center,-transport,-spine,result] [ask="RO bisects ∠DRB. Why was the inequality k > 1 essential?"] [note="It guarantees that (k−1)d points along RD. A negative coefficient would reverse that ray and could give an exterior bisector instead. The order on AC, checked before introducing the dilation, decides the distinction."]
# Right angles on a diagonal

A = (-5, 0)
C = (5, 0)
D = (2, 2.55)
X = intersect(line(A, C), perp(D, line(A, D)))
Y = intersect(line(A, C), perp(D, line(C, D)))
u = intersect(perp_bisector(C, X), perp(C, line(C, rotate(X, C, -angle(C, A, D))))) [hidden]
v = intersect(perp_bisector(A, Y), perp(A, line(A, rotate(Y, A, angle(D, C, A))))) [hidden]
B = intersect(circle(u, C), circle(v, A), far_from(D))
q = polygon(A, B, C, D)
s_1 = segment(A, C) [color=gray]
s_2 = segment(D, X) [color=blue]
s_3 = segment(D, Y) [color=blue]
s_4 = segment(B, X) [color=teal]
s_5 = segment(B, Y) [color=teal]
O = circumcenter(B, X, Y)
R = intersect(perp_bisector(A, C), parallel(O, line(A, C))) [label_angle=215, label_dist=9]
s_6 = segment(R, O) [color=purple]
s_7 = segment(R, D) [color=purple, layers=result]
s_8 = segment(R, B) [color=purple, layers=result]

Ω = circle(A, C, D) [color=gray, dash=dashed, layers=points]
U = reflect(A, center(Ω)) [color=orange, layers=points]
V = reflect(C, center(Ω)) [color=orange, layers=points]

rect = polygon(A, V, U, C) [color=orange, layers=box]
du = segment(D, U) [color=blue, layers=box]
dv = segment(D, V) [color=blue, layers=box]

rightU = circle(midpoint(X, U), U) [color=blue, dash=dashed, layers=pair]
rightV = circle(midpoint(Y, V), V) [color=teal, dash=dashed, layers=pair]
bu = segment(B, U) [color=orange, layers=pair]
bv = segment(B, V) [color=orange, layers=pair]

ring = circle(B, X, Y) [color=purple, layers=diam]
B_1 = reflect(B, O) [color=purple, label_angle=130, label_dist=9, layers=diam]
bb = segment(B, B_1) [color=purple, layers=diam]
bx = segment(B_1, X) [color=purple, layers=diam]
by = segment(B_1, Y) [color=purple, layers=diam]

W = circumcenter(B, U, V) [color=orange, layers=center]

large = polygon(B, U, V) [color=orange, width=2, layers=transport]

db = segment(D, W) [color=purple, dash=dashed, layers=spine]
rw = segment(R, W) [color=orange, layers=spine]
rightR = mark_right(W, R, O) [color=orange, layers=spine]

angD = mark_angle(D, R, O) [color=purple, layers=result]
angB = mark_angle(O, R, B) [color=purple, layers=result]
