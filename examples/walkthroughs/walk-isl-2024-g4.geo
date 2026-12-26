@version 2
@writeup "## ISL 2024 G4\n\nLet $ABCD$ be a quadrilateral with $AB$ parallel to $CD$ and $AB<CD$. Lines $AD$ and $BC$ intersect at a point $P$. Point $X\\ne C$ on the circumcircle of triangle $ABC$ is such that $PC=PX$. Point $Y\\ne D$ on the circumcircle of triangle $ABD$ is such that $PD=PY$. Lines $AX$ and $BY$ intersect at $Q$.\n\nProve that $PQ$ is parallel to $AB$.\n"
@title "ISL 2024 G4 · A common scale for four centers"
@layer base [visible=true]
@layer one [visible=false]
@layer two [visible=false]
@layer feet [visible=false]
@layer centers [visible=false]
@layer image [visible=false]
@layer setup [visible=true]
@layer target [visible=false]
@view step_1 [layers=main,base,-one,-two,-feet,-centers,-image,setup,-target] [ask="PC = PX. Besides P, which familiar point must lie on the perpendicular bisector of CX?"] [note="Let O be the center of circle ABC and H the center of circle PCX. Since O, H and P are all equidistant from C and X, they lie on one line. Introducing H also lets us use a second common chord later."]
@view step_2 [layers=main,base,one,-two,-feet,-centers,-image,setup,-target] [ask="P, H and O are collinear. Project H and O onto line PC. Which two midpoints appear?"] [note="H projects to the midpoint of PC, as PC is a chord of its circle. O projects to the midpoint of BC. The order on the ray is P, B, C since AB ∥ CD and AB < CD. Hence the two projections are at distances PC/2 and (PB + PC)/2 from P."]
@view step_3 [layers=main,base,one,-two,feet,-centers,-image,setup,-target] [ask="The projected ratio gives PH/PO = PC/(PB + PC). What is the corresponding ratio on the D side?"] [note="The projections are on the same ray, so H lies on ray PO. For the centers N of circle ABD and J of circle PDY, the perpendicular bisector of DY gives P, J, N collinear. Projecting onto PD yields PJ/PN = PD/(PA + PD), again on one ray."]
@view step_4 [layers=main,base,one,two,-feet,-centers,-image,setup,-target] [ask="PB/PC = PA/PD by parallelism. What single dilation now sends O and N to H and J?"] [note="Both ratios equal 1/(1 + PB/PC), giving the same positive scale about P. Consequently HJ ∥ ON. The two original circles share AB, so ON ⟂ AB. Thus HJ ⟂ AB too. In the isosceles case the original circles coincide and the construction would give Q = P, excluded when line PQ is defined."]
@view step_5 [layers=main,-base,one,two,-feet,centers,image,-setup,-target] [ask="HJ ⟂ AB. Reflect P in HJ to get R. Why is PR parallel to AB, and which two circles contain R?"] [note="Both circles with centers H and J pass through P and are preserved by reflection in HJ. Their other common point R satisfies PR ⟂ HJ, hence PR ∥ AB. If P lay on HJ, it would be on ON, the perpendicular bisector of AB, again giving the isosceles case."]
@view step_6 [layers=main,base,one,-two,-feet,centers,image,-setup,-target] [ask="R lies on circle PCX and PR ∥ AB. Compare ∠RXC and ∠AXC. Which line contains R?"] [note="Use directed angles modulo 180°. On circle PCX, ∠RXC = ∠RPC. The parallels and B, C, P collinear give ∠RPC = ∠ABC, which is ∠AXC on the original circle. Hence R lies on AX. If R = X this incidence is immediate."]
@view step_7 [layers=main,base,-one,two,-feet,centers,-image,setup,target] [ask="The same angle transfer gives R on BY. What does that tell us about the original intersection Q?"] [note="Here ∠RYD = ∠RPD = ∠BAD = ∠BYD. If R = Y the incidence is already known. Thus R is the common point Q of AX and BY. Since PR ∥ AB, the desired parallelism follows. Ask why the extra circles used P. Their shared chord automatically passes through the point where the target line must start."]
# Equal distances from the apex of a trapezoid

D = (-5, 0)
C = (5, 0)
A = (1, 6)
ab = parallel(A, line(D, C)) [color=gray, dash=dashed]
B = on(ab, 3/8)
q = polygon(A, B, C, D)
P = intersect(line(A, D), line(B, C))
s_1 = segment(P, D) [color=gray]
s_2 = segment(P, C) [color=gray]
u = circumcircle(A, B, C) [color=blue, layers=base]
v = circumcircle(A, B, D) [color=teal, layers=base]
X = intersect(u, circle(P, C), other(C))
Y = intersect(v, circle(P, D), other(D))
Q = intersect(line(A, X), line(B, Y)) [layers=setup]
s_3 = segment(P, X) [color=blue]
s_4 = segment(A, X) [color=blue]
s_5 = segment(A, Q) [color=blue, layers=setup]
s_6 = segment(P, Y) [color=teal]
s_7 = segment(B, Y) [color=teal]
s_8 = segment(B, Q) [color=teal, layers=setup]
s_9 = segment(P, Q) [color=purple, layers=target]

O = circumcenter(A, B, C) [color=blue, label_angle=160, label_dist=8, layers=one]
H = circumcenter(P, C, X) [color=orange, label_angle=150, label_dist=7, layers=one]
h = circle(H, P) [color=orange, layers=one]
po = segment(P, O) [color=orange, layers=one]
cx = segment(C, X) [color=orange, layers=one]

N = circumcenter(A, B, D) [color=teal, layers=two]
J = circumcenter(P, D, Y) [color=purple, label_angle=0, label_dist=8, layers=two]
j = circle(J, P) [color=purple, layers=two]
pn = segment(P, N) [color=purple, layers=two]
dy = segment(D, Y) [color=purple, layers=two]

U = midpoint(P, C) [color=orange, label_angle=340, label_dist=6, layers=feet]
V = midpoint(B, C) [color=blue, label_angle=0, label_dist=8, layers=feet]
hu = segment(H, U) [color=orange, dash=dashed, layers=feet]
ov = segment(O, V) [color=blue, dash=dashed, layers=feet]

onAxis = line(O, N) [color=gray, dash=dashed, layers=centers]
hj = line(H, J) [color=purple, dash=dashed, layers=centers]

R = reflect(P, hj) [color=orange, layers=image]
pr = segment(P, R) [color=orange, layers=image]
