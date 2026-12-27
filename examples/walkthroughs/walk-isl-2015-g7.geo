@version 2
@writeup "## ISL 2015 G7\n\nLet $ABCD$ be a convex quadrilateral, and let $P$, $Q$, $R$, and $S$ be points on the sides $AB$, $BC$, $CD$, and $DA$, respectively. Let the line segments $PR$ and $QS$ meet at $O$. Suppose that each of the quadrilaterals $APOS$, $BQOP$, $CROQ$, and $DSOR$ has an incircle.\n\nProve that the lines $AC$, $PQ$, and $RS$ are either concurrent or parallel to each other.\n"
@title "ISL 2015 G7 · Making four incircles cancel in Menelaus"
@layer centres [visible=false]
@layer sides [visible=false]
@layer corner [visible=false]
@layer halves [visible=false]
@layer disks [visible=false]
@layer reverse [visible=false]
@view meet [layers=main,-centres,-sides,-corner,-halves,-disks,-reverse] [ask="Treat AC as a common side of triangles ABC and CDA. What product of side ratios would make PQ and RS meet it in the same place?"] [note="If PQ meets AC at X then Menelaus gives (AP/PB)(BQ/QC) = AX/CX. For RS the product (CR/RD)(DS/SA) gives CX/AX. Thus we want the four factors to multiply to 1. An external division ratio determines X uniquely, with ratio 1 corresponding to a parallel."]
@view insert [layers=main,-centres,sides,-corner,-halves,-disks,-reverse] [ask="We want (AP/PB)(BQ/QC)(CR/RD)(DS/SA) = 1. What factors can we insert to work with one small quadrilateral at a time?"] [note="Insert (OP/OS)(OQ/OP)(OR/OQ)(OS/OR), whose product is 1. The first group becomes AP · PO/(OS · SA) in APOS. Cycle the letters to obtain one such quotient for each incircle."]
@view area [layers=main,centres,-sides,corner,-halves,-disks,-reverse] [ask="Group AP · PO/(OS · SA) in APOS. For incentre U and radius r, how can twice area AUP express AP using sin ∠AUP?"] [note="If the inradius is r, then r · AP = UA · UP · sin ∠AUP. Apply this to all four sides. Since U lies on the angle bisectors, ∠AUP = 180° − (∠A + ∠P)/2 using the angles of APOS. The same formula gives ∠OUS = 180° − ∠AUP."]
@view cancel [layers=main,centres,-sides,corner,-halves,-disks,-reverse] [ask="r · AP = UA · UP · sin ∠AUP, and opposite angles around U sum to 180°. In AP · PO/(OS · SA), which factors survive?"] [note="Each opposite pair has equal sines. The radii, UA and UO cancel too. Only UP²/US² remains. With centres U, V, W, Z in cyclic order we obtain the square of (UP/US)(VQ/VP)(WR/WQ)(ZS/ZR)."]
@view join [layers=main,centres,-sides,-corner,halves,-disks,-reverse] [ask="Only UP²/US² survives. Cycling gives the square of (UP/VP)(VQ/WQ)(WR/ZR)(ZS/US). Why are ∠UPV and ∠UOV right?"] [note="At P, the centres lie on the bisectors of supplementary angles with common side PO. At O they also bisect supplementary angles. Hence both angles are right, giving U, P, V, O on the circle of diameter UV. Likewise V, Q, W, O lie on the circle of diameter VW."]
@view similar [layers=main,centres,-sides,-corner,-halves,disks,-reverse] [ask="In the two diameter circles, ∠PUV = ∠POV and ∠QWV = ∠QOV. How does the bisector OV make the first two ratios cancel?"] [note="The angles are acute and ∠POV = ∠QOV. Thus the right triangles UPV and WQV are similar in that order, giving UP/VP = WQ/VQ. The product of the first two ratios is 1."]
@view repeat [layers=main,centres,-sides,-corner,-halves,-disks,reverse] [ask="We have (UP/VP)(VQ/WQ) = 1. Which bisector makes (WR/ZR)(ZS/US) = 1?"] [note="OZ bisects ROS. The circles on WZ and ZU likewise give similar right triangles WRZ and USZ. Hence WR/ZR = US/ZS. The four-factor product and its square are both 1, exactly the needed Menelaus condition."]
@view check [layers=main,-centres,sides,-corner,-halves,-disks,-reverse] [ask="The product is 1, so Menelaus gives one common point when PQ meets AC. What happens when (AP/PB)(BQ/QC) = 1?"] [note="Then PB/PA = BQ/QC, so PQ ∥ AC by proportional division. The remaining product is also 1, giving RS ∥ AC. This accounts for the parallel alternative without introducing an intersection at infinity."]
# A quadrilateral divided into four tangential quadrilaterals

# The four centres appear when the area comparison begins.
O = (0, 0)
a = line(O, (1, 0)) [hidden]
b = rotate(a, O, 72) [hidden]
i = rotate(a, O, 36) [hidden]
j = perp(O, i) [hidden]
U = on(i, 3) [layers=centres]
V = on(j, 1.6) [layers=centres]
W = on(i, -1.5) [layers=centres]
Z = on(j, -1.3) [layers=centres]
u = circle(U, foot(U, a)) [color=blue]
v = circle(V, foot(V, a)) [color=teal]
w = circle(W, foot(W, a)) [color=blue]
z = circle(Z, foot(Z, a)) [color=teal]
x_1 = tangent(u, v, along(-), far_from(O)) [hidden]
x_2 = tangent(v, w, along(-), far_from(O)) [hidden]
x_3 = tangent(w, z, along(-), far_from(O)) [hidden]
x_4 = tangent(z, u, along(-), far_from(O)) [hidden]
A = intersect(x_4, x_1)
B = intersect(x_1, x_2)
C = intersect(x_2, x_3)
D = intersect(x_3, x_4)
P = intersect(x_1, b)
Q = intersect(x_2, a)
R = intersect(x_3, b)
S = intersect(x_4, a)
q = polygon(A, B, C, D)
s_1 = segment(P, R) [color=gray]
s_2 = segment(Q, S) [color=gray]
m = line(A, C) [color=purple, layers=sides]
n = line(P, Q) [color=purple, layers=sides]
r = line(R, S) [color=purple, layers=sides]
T = intersect(n, r) [color=purple, layers=sides]

apu = polygon(A, P, U) [color=orange, layers=corner]
pou = polygon(P, O, U) [color=orange, layers=corner]
osu = polygon(O, S, U) [color=purple, layers=corner]
sau = polygon(S, A, U) [color=purple, layers=corner]

up = segment(U, P) [color=blue, layers=halves]
vp = segment(V, P) [color=teal, layers=halves]
ov = segment(O, V) [color=orange, layers=halves]
ou = segment(O, U) [color=orange, layers=halves]
rp = mark_right(U, P, V) [layers=halves]
ro = mark_right(U, O, V) [layers=halves]

uv = diameter_circle(U, V) [color=orange, layers=disks]
vw = diameter_circle(V, W) [color=purple, layers=disks]
upv = polygon(U, P, V) [color=orange, layers=disks]
wqv = polygon(W, Q, V) [color=purple, layers=disks]
vo = segment(V, O) [color=teal, layers=disks]

wz = diameter_circle(W, Z) [color=orange, layers=reverse]
zu = diameter_circle(Z, U) [color=purple, layers=reverse]
wrz = polygon(W, R, Z) [color=orange, layers=reverse]
usz = polygon(U, S, Z) [color=purple, layers=reverse]
zo = segment(Z, O) [color=teal, layers=reverse]
