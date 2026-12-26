@version 2
@writeup "## APMO 2023 P3\n\nLet $ABCD$ be a parallelogram. Let $W, X, Y$, and $Z$ be points on sides $AB, BC, CD$, and $DA$, respectively, such that the incenters of triangles $AWZ, BXW, CYX$ and $DZY$ form a parallelogram. Prove that $WXYZ$ is a parallelogram.\n"
@title "APMO 2023 P3 · Make a longer side force a shorter one"
@layer axes [visible=false]
@layer disks [visible=false]
@layer first [visible=false]
@layer small [visible=false]
@layer other [visible=false]
@layer result [visible=false]
@view bisectors [layers=main,-axes,-disks,-first,-small,-other,-result] [ask="Each incentre is on an angle bisector of the large parallelogram. How are the bisectors through A and C related?"] [note="Their inward unit vectors are opposites, as are the ones at B and D. The two directions are perpendicular because adjacent angles are supplementary. Call the directions at A and B by u and v."]
@view sum [layers=main,axes,-disks,-first,-small,-other,-result] [ask="Write I₁ = A + su, I₃ = C − tu and use v for the other two. What does the parallelogram of incentres tell us?"] [note="Write I₂ = B + pv and I₄ = D − qv. The vector identity I₁ + I₃ = I₂ + I₄ reduces to (s−t)u = (p−q)v since A+C = B+D. Independence of u and v forces s = t and p = q."]
@view radii [layers=main,axes,disks,-first,-small,-other,-result] [ask="What must be equal for each pair of opposite corner triangles? Does that already make them congruent?"] [note="Their inradii agree, since each is the distance from its corner times the sine of half the shared corner angle. Equal radius alone leaves flexibility. Investigate what happens if one adjacent side grows."]
@view order [layers=main,-axes,disks,first,-small,-other,-result] [ask="Suppose AW > CY. How must AZ compare with CX if the two inradii agree?"] [note="Move triangle CYX by a half-turn about the centre O of ABCD. Its corner C goes to A. If AZ ≥ CX it fits strictly inside AWZ in the sense of containment with at least one side shortened. The smaller inradius would be strictly less. Hence AZ < CX."]
@view strict [layers=main,-axes,-disks,first,small,-other,-result] [ask="Why is the inradius strictly increasing when one side of a fixed angle is extended and the other stays fixed?"] [note="The original incircle still touches the two rays, but its contact point on the opposite side is now interior to the larger triangle. The circle has positive clearance from the new side. A small enlargement centred at the corner still fits."]
@view reverse [layers=main,-axes,disks,-first,-small,other,-result] [ask="From AZ < CX, compare DZ with BX. From AW > CY, compare DY with BW. Can both comparisons hold?"] [note="Since AD = BC and CD = AB, we have DZ > BX and DY > BW. The triangle at D has both sides larger than their counterparts at B, contradicting equality of inradii."]
@view conclude [layers=main,-axes,-disks,-first,-small,-other,result] [ask="Exchange opposite corners to exclude AW < CY too. What are the midpoints of WY and XZ?"] [note="Thus AW = CY. Strict monotonicity then gives AZ = CX. The half-turn about O exchanges W and Y, and X and Z, so both diagonals have midpoint O. That is exactly the parallelogram condition."]
# A quadrilateral formed by four incentres

A = (-3, 3)
B = (4, 3)
C = (3, -2) [label_angle=0]
D = translate(C, B, A)
q = polygon(A, B, C, D)
W = on(segment(A, B), 3/10) [label_angle=90]
X = on(segment(B, C), 3/5) [label_angle=0, label_dist=13]
# T places Y and Z by parallels. When moving T keep both points inside their sides.
# Guided lesson for apmo-2023-p3
# Move T such that dist(U, line(A, B)) = dist(V, line(A, B)) and dist(U, line(A, D)) = dist(V, line(A, D))
T = (3/2, 1) [hidden]
Y = intersect(parallel(T, line(B, C)), segment(C, D)) [label_angle=90]
Z = intersect(parallel(T, line(A, B)), segment(D, A))
r = polygon(W, X, Y, Z) [color=purple]
I_1 = incenter(A, W, Z)
I_2 = incenter(B, X, W)
I_3 = incenter(C, Y, X) [label_angle=45]
I_4 = incenter(D, Z, Y)
u = polygon(I_1, I_2, I_3, I_4) [color=teal]
U = midpoint(I_1, I_3) [hidden]
V = midpoint(I_2, I_4) [hidden]

a_1 = segment(A, I_1) [color=orange, layers=axes]
a_2 = segment(B, I_2) [color=blue, layers=axes]
a_3 = segment(C, I_3) [color=orange, layers=axes]
a_4 = segment(D, I_4) [color=blue, layers=axes]

w_1 = incircle(A, W, Z) [color=orange, layers=disks]
w_2 = incircle(B, X, W) [color=blue, layers=disks]
w_3 = incircle(C, Y, X) [color=orange, layers=disks]
w_4 = incircle(D, Z, Y) [color=blue, layers=disks]

O = midpoint(A, C) [color=purple, layers=first]
f = polygon(A, W, Z) [color=orange, layers=first]
g = polygon(C, Y, X) [color=orange, layers=first]

T_1 = on(segment(A, W), 2/3) [color=teal, layers=small]
sm = incircle(A, T_1, Z) [color=teal, layers=small]
large = incircle(A, W, Z) [color=orange, layers=small]
zt = segment(Z, T_1) [color=teal, layers=small]

d_1 = polygon(D, Z, Y) [color=blue, layers=other]
d_2 = polygon(B, X, W) [color=blue, layers=other]

midpointO = midpoint(A, C) [label="O", color=purple, layers=result]
wy = segment(W, Y) [color=orange, layers=result]
xz = segment(X, Z) [color=teal, layers=result]

claim XW ∥ ZY
claim XY ∥ WZ
claim WY, XZ, AC concurrent
claim I_1I_2 ∥ I_3I_4
