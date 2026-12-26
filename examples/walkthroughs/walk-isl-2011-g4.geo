@version 2
@writeup "## ISL 2011 G4\n\nLet $ABC$ be an acute triangle with circumcircle $\\Omega$. Let $B_0$ be the midpoint of $AC$ and let $C_0$ be the midpoint of $AB$. Let $D$ be the foot of the altitude from $A$, and let $G$ be the centroid of the triangle $ABC$. Let $\\omega$ be a circle through $B_0$ and $C_0$ that is tangent to the circle $\\Omega$ at a point $X\\ne A$.\n\nProve that the points $D$, $G$, and $X$ are collinear.\n"
@title "ISL 2011 G4 · Matching a tangent point to a reflected altitude"
@layer median [visible=false]
@layer half [visible=false]
@layer tangents [visible=false]
@layer disk [visible=false]
@layer result [visible=false]
@view midpoints [layers=main,-median,-half,-tangents,-disk,-result] [ask="Let M bisect BC. The homothety centred at G with factor −½ sends A to M and BC to B₀C₀. Where must D go?"] [note="The altitude through A maps to the perpendicular through M to B₀C₀. Let Q be its foot. Then D, G, Q are collinear. We need Q, D, X on a line as well. In the isosceles case AB = AC, both circle centres and X are on the symmetry axis, so assume AB ≠ AC."]
@view reflection [layers=main,median,-half,-tangents,-disk,-result] [ask="D maps to the foot Q from M to B₀C₀, so Q lies on DG. Why does reflecting A in B₀C₀ give D? What happens to ∠AQB₀?"] [note="This midline is parallel to BC and halfway from A to BC. It bisects AD perpendicularly. Hence the turn from QA to the midline equals that from the midline to QD modulo 180°. We want the same turn to QX."]
@view radical [layers=main,median,half,-tangents,-disk,-result] [ask="Reflection gives ∠AQB₀ = ∠B₀QD. Add the circle AB₀C₀. Where is it tangent to Ω, and how do the radical axes meet?"] [note="It is the image of Ω under dilation of factor ½ at A, so their radical axis is the tangent at A. Its radical axis with ω is B₀C₀. Since AB ≠ AC, these lines meet at W. By equal powers W also lies on the common tangent to ω and Ω at X."]
@view diameter [layers=main,median,-half,tangents,-disk,-result] [ask="The tangents at A and X meet B₀C₀ at the same W. If O is the centre of Ω, why are A, X and Q on the circle of diameter WO?"] [note="WA and WX are perpendicular to OA and OX. Also O lies on the perpendicular bisector of BC through M and Q, so OQ ⟂ WQ. All three right angles stand on WO."]
@view swap [layers=main,median,-half,tangents,disk,-result] [ask="On the diameter circle ∠AQW = ∠AXW. Since WA = WX, where can we move ∠AXW next?"] [note="Triangle AWX is isosceles, so ∠AXW = ∠WAX. On the same circle ∠WAX = ∠WQX. Combining, ∠AQW = ∠WQX modulo 180°."]
@view join [layers=main,median,half,tangents,-disk,-result] [ask="Reflection gave ∠AQW = ∠WQD, and we now have ∠AQW = ∠WQX. What follows?"] [note="QD and QX make the same directed angle with QW modulo 180°, so D, Q, X are collinear. Since the original homothety put G on DQ, the three requested points lie on this line."]
@view check [layers=main,median,-half,-tangents,-disk,result] [ask="D, G, X are collinear. Which part of the argument needs separate care when AB = AC?"] [note="The tangent at A becomes parallel to B₀C₀, so the finite point W disappears. The perpendicular bisectors of BC and B₀C₀ are then the same symmetry axis, which already contains G, D and the point of tangency X."]
# A tangent circle through two midpoints

A = (-2, 6)
B = (-4, 0)
C = (4, 0)
abc = polygon(A, B, C)
Ω = circumcircle(A, B, C) [color=blue, label="Ω"]
B_0 = midpoint(A, C) [label_angle=0, label_dist=20]
C_0 = midpoint(A, B)
D = foot(A, B, C)
G = centroid(A, B, C)
L = intersect(line(B_0, C_0), radical_axis(Ω, diameter_circle(B_0, C_0))) [hidden]
X = tangent_point(L, Ω, far_from(A))
ω = circumcircle(B_0, C_0, X) [color=teal, label="ω", label_angle=285, label_dist=9]
s_1 = segment(A, D) [color=gray]
s_2 = segment(B_0, C_0) [color=gray]

M = midpoint(B, C) [label_angle=270, label_dist=8, layers=median]
Q = foot(M, B_0, C_0) [label_angle=150, label_dist=7, layers=median]
mq = segment(M, Q) [color=orange, layers=median]
am = segment(A, M) [color=gray, layers=median]
dq = segment(D, Q) [color=orange, layers=median]

small = circumcircle(A, B_0, C_0) [color=orange, layers=half]
aq = segment(A, Q) [color=purple, layers=half]
qx = segment(Q, X) [color=purple, layers=half]

W = intersect(tangent(A, Ω), line(B_0, C_0)) [layers=tangents]
O = center(Ω) [label_angle=338, label_dist=8, layers=tangents]
wa = segment(W, A) [color=orange, layers=tangents]
wx = segment(W, X) [color=orange, layers=tangents]
wo = segment(W, O) [color=gray, dash=dashed, layers=tangents]
wq = segment(W, Q) [color=teal, layers=tangents]
oa = segment(O, A) [color=purple, layers=tangents]
ox = segment(O, X) [color=purple, layers=tangents]

g = diameter_circle(W, O) [color=orange, layers=disk]
ax = segment(A, X) [color=teal, layers=disk]
aq1 = segment(A, Q) [color=teal, layers=disk]
qx1 = segment(Q, X) [color=teal, layers=disk]

dx = line(D, X) [color=orange, layers=result]
