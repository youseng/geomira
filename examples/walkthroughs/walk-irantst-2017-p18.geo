@version 2
@writeup "## Iran TST 2017 P18\n\nIn triangle $ABC$ denote by $O$ and $H$ be the circumcenter and the orthocenter. The point $P$ is the reflection of $A$ with respect to $OH$. Assume that $P$ is not on the same side of $BC$ as $A$. Points $E$ and $F$ lie on sides $AB$ and $AC$, respectively, such that $BE=PC$ and $CF=PB$. Let $K$ be the intersection point of $AP$ and $OH$. Prove that $\\angle EKF=90^\\circ$.\n"
@title "Iran TST 2017 P18 · Transfer a right angle along the Euler line"
@layer outer [visible=false]
@layer para [visible=false]
@layer right [visible=false]
@layer midpoints [visible=false]
@layer result [visible=false]
@view start [layers=main,-outer,-para,-right,-midpoints,-result] [ask="Why does P lie on the circumcircle? What does reflection tell us about K?"] [note="Since O is on the mirror OH, OP = OA and K is the midpoint of AP. First assume P is strictly across BC from A. Then A,B,P,C occur in this cyclic order up to reversal. We will build two points on the diameter circle of EF using the Euler line."]
@view parallelogram [layers=main,outer,para,-right,-midpoints,-result] [ask="Complete parallelogram BPCR. Why does R lie on OH? Try writing the orthocenter with O as origin."] [note="The parallelogram gives R = B+C−P. Since H = A+B+C by the equal-radius altitude identities, we get R = H−2K. Both H and K are on the line through O, so R is there too. In particular RK is perpendicular to AP if R ≠ K."]
@view directions [layers=main,-outer,para,right,-midpoints,-result] [ask="Let e(UV) denote the unit vector from U to V. Express E−R and F−R as sums of equal-length vectors."] [note="Using BE = PC and CF = PB with the parallelogram gives E−R = PC(e(BA)+e(CP)) and F−R = PB(e(CA)+e(BP)). We can evaluate their dot product by pairing opposite angles in the cyclic quadrilateral."]
@view cancel [layers=main,outer,para,right,-midpoints,-result] [ask="Which terms in (E−R)·(F−R) cancel? Why is this useful even if R is one endpoint?"] [note="After removing PC·PB, the terms are cos BAC + cos BPC and cos ABP + cos PCA. Each sum is zero since the angles are supplementary. Thus R lies on the circle of diameter EF, including the possibility R = E or F. With J the midpoint of EF, it remains to show JK = JR."]
@view shift [layers=main,-outer,-para,-right,midpoints,-result] [ask="Let M bisect BC. Why is J−M parallel to AP? Replace PB and PC by sines in the circumcircle."] [note="Twice J−M is −PC e(AB)−PB e(AC). Dividing by minus the circumdiameter leaves sin PAC e(AB)+sin PAB e(AC). Its perpendicular components relative to AP cancel since AP lies in the interior of angle BAC. Thus JM has the required direction."]
@view finish [layers=main,-outer,para,-right,midpoints,result] [ask="M also bisects RP. How does its projection onto OH locate the perpendicular bisector of RK?"] [note="Project onto OH. P goes to K, and J has the same projection as M since JM ∥ AP. The projection of M is the midpoint of RK because R is fixed. Thus JK = JR, also immediate if R = K. Now K lies on the diameter circle of EF, so ∠EKF = 90°."]
@view endpoint [layers=main,outer,-para,-right,-midpoints,result] [ask="Could P lie on BC itself? Recheck the argument without using a unit vector along a zero chord."] [note="Then P is B or C. For P = B, OH is the perpendicular bisector of AB. With O as origin, C = H−2K lies on OH. Thus F = C and KF ⟂ AB. Also E lies on AB and BE = BC > BK by right triangle BKC. So EK ⟂ KF. Interchanging B,C handles P = C."]
# Reflection in the Euler line
# Source: https://www.scribd.com/document/776868664/Iran-IMO-Booklet-2000-24

# Test 3, day 2, problem 6.

# 2017 Team Selection Test, p. 16.

B = (-4, 0)
C = (4, 0)
A = (-5, 6.5)
abc = polygon(A, B, C)

O = circumcenter(A, B, C)
H = orthocenter(A, B, C)
oh = line(O, H) [color=gray]
P = reflect(A, oh)
ap = segment(A, P) [color=gray, dash=dashed]
E = intersect(segment(B, A), circle(B, dist(P, C)), near(A))
F = intersect(segment(C, A), circle(C, dist(P, B)), near(A))
be = segment(B, E) [color=blue]
cf = segment(C, F) [color=teal]
pc = segment(P, C) [color=blue]
pb = segment(P, B) [color=teal]
K = intersect(ap, oh)
ke = segment(K, E) [color=purple, layers=result]
kf = segment(K, F) [color=purple, layers=result]

w = circle(O, A) [color=orange, layers=outer]

R = translate(B, P, C) [color=orange, layers=para]
br = segment(B, R) [color=teal, layers=para]
cr = segment(C, R) [color=blue, layers=para]

er = segment(E, R) [color=blue, layers=right]
fr = segment(F, R) [color=teal, layers=right]

M = midpoint(B, C) [color=orange, layers=midpoints]
J = midpoint(E, F) [color=orange, layers=midpoints]
jm = segment(J, M) [color=orange, width=2, layers=midpoints]
ef = segment(E, F) [color=purple, layers=midpoints]

u = diameter_circle(E, F) [color=purple, layers=result]
right1 = mark_right(E, K, F) [color=purple, layers=result]
