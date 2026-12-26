@version 2
@writeup "## Malaysian Squad Selection Test 2025 P2\n\nLet $ABC$ be a triangle, and $M$ the midpoint of $BC$. A line perpendicular to $AC$ through $C$ intersects the perpendicular bisector of $BC$ at $D$. Suppose point $E$ lies on line $AD$, such that $BE$ is parallel $CD$. Prove that $\\angle ABC = \\angle BEM$.\n"
@title "Malaysian Squad Selection Test 2025 P2 · Keep track of the rays in an angle comparison"
@layer given [visible=true]
@layer guide [visible=false]
@layer height [visible=false]
@layer turn [visible=false]
@layer other [visible=false]
@layer emphasis [visible=false]
@view read [layers=main,given,-guide,-height,-turn,-other,-emphasis] [ask="Set M=(0,0), B=(−1,0), C=(1,0) and A=(x,y) with y>0. If D=(0,d), what equation does CD⊥AC give?"] [note="Take the dot product (−1,d)·(x−1,y)=0. This gives d=(x−1)/y. The drawing fixes a unit by MB=MC=1. The statement allows A on either side of either perpendicular through the endpoints of BC."]
@view direction [layers=main,given,guide,-height,-turn,-other,-emphasis] [ask="Now d=(x−1)/y. Write e=(1,−d), parallel to CD. How can we express E using a signed parameter t from B?"] [note="Write E=B+te=(t−1,−dt). Then E−D=(t−1,−d(t+1)) must be parallel to A−D=(x,y−d). The sign of t matters because the question compares angles between rays."]
@view cross [layers=main,given,guide,height,-turn,-other,-emphasis] [ask="E=(t−1,−dt) lies on AD. Equate the determinant of E−D and A−D to zero. What is t?"] [note="The equation (t−1)(y−d)+dx(t+1)=0 yields t=(y−(x+1)d)/(y+(x−1)d). Substituting d gives t=(y²+1−x²)/(y²+(x−1)²). The denominator is positive. If t=0 then E=B, and if x=1 then E=M, so neither defines the stated angle."]
@view resolve [layers=main,given,-guide,-height,turn,-other,-emphasis] [ask="With t=(y²+1−x²)/(y²+(x−1)²), set f=(d,1) perpendicular to e. For EM=(1−t,dt), what are e·EM and f·EM?"] [note="We find e·EM=1−t(1+d²)=(x²−1)/y² and f·EM=d=(x−1)/y. Since e and f have equal length, these two products give the components in the rotated frame up to a common positive factor. Together they are (x−1)(x+1,y)/y²."]
@view sign [layers=main,given,guide,-height,turn,-other,-emphasis] [ask="In these axes EM points along (x−1)(x+1,y), while EB=−te. Compare with BA=(x+1,y) and BC=(2,0). Which signs matter?"] [note="When −t and x−1 have the same sign, both rays keep their directions or both reverse, giving ∠BEM=∠ABC. When they have opposite signs, exactly one ray reverses and the angles are supplementary. We need to test whether the givens rule out the second case."]
@view test [layers=main,-given,-guide,-height,-turn,other,-emphasis] [viewport=7.5,21,4.35] [frame=370,420] [ask="Opposite signs give supplements. Try A=(30,45), B=(−15,0), C=(15,0). Do D=(0,5) and E=(−6,−3) meet every condition?"] [note="M is the origin and D lies on the perpendicular bisector. CD=(−15,5) is perpendicular to CA=(15,45). Also BE=(9,−3)=−3 CD/5 and DE=(−6,−8)=−DA/5. Thus the configuration obeys all the stated hypotheses."]
@view compare [layers=main,-given,-guide,-height,-turn,other,emphasis] [viewport=7.5,21,4.35] [frame=370,420] [ask="For this triangle compare BA·BC and EB·EM. Can the two ordinary angles be equal?"] [note="Here BA·BC=(45,45)·(30,0)=1350>0, while EB·EM=(−9,3)·(6,3)=−45<0. The first angle is 45°. Since the two must be equal or supplementary, the second is 135°. Thus the unrestricted assertion is false."]
@view check [layers=main,given,guide,height,turn,-other,-emphasis] [ask="The example gives supplementary angles. Back in unit coordinates, why does −1<x<1 ensure equality of the ordinary angles?"] [note="For −1<x<1 we have t=(y²+1−x²)/(y²+(x−1)²)>0 and x−1<0. The two signs agree. Thus placing the foot from A inside BC suffices for the proposed equality. In general the sign test gives equality or supplementary angles wherever the construction is defined."]
# A perpendicular bisector and a pair of parallels
# Source: https://artofproblemsolving.com/community/c4978959

# Day 1, August 23, 2025.

A = (-2, 5.5) [layers=given]
B = (-4, 0) [layers=given]
C = (4, 0) [layers=given]
abc = polygon(A, B, C) [layers=given]
M = midpoint(B, C) [layers=given]
cd = perpendicular(C, line(A, C)) [color=blue, layers=given]
md = perp_bisector(B, C) [color=gray, dash=dashed, layers=given]
D = intersect(cd, md) [layers=given]
ad = line(A, D) [color=teal, layers=given]
be = parallel(B, cd) [color=blue, layers=given]
E = intersect(ad, be) [layers=given]
em = segment(E, M) [color=purple, layers=given]

cdSeg = segment(C, D) [color=blue, width=2, layers=guide]
beSeg = segment(B, E) [color=blue, width=2, layers=guide]
claim parallel(BE, CD)

adSeg = segment(A, D) [color=teal, width=2, layers=height]
dm = segment(D, M) [color=orange, layers=height]
claim collinear(A, D, E)
claim perpendicular(AC, CD)

perpE = perp(E, be) [color=orange, dash=dashed, layers=turn]
abmark = mark_angle(A, B, C) [color=purple, layers=turn]
emmark = mark_angle(B, E, M) [color=purple, layers=turn]

A_2 = (30, 45) [label="A", layers=other]
B_2 = (-15, 0) [label="B", label_angle=145, label_dist=10, layers=other]
C_2 = (15, 0) [label="C", layers=other]
abc2 = polygon(A_2, B_2, C_2) [layers=other]
M_2 = midpoint(B_2, C_2) [label="M", label_angle=320, label_dist=12, layers=other]
cd2 = perp(C_2, line(A_2, C_2)) [color=blue, layers=other]
md2 = perp_bisector(B_2, C_2) [color=gray, dash=dashed, layers=other]
D_2 = intersect(cd2, md2) [label="D", label_angle=130, label_dist=12, layers=other]
ad2 = line(A_2, D_2) [color=teal, layers=other]
be2 = parallel(B_2, cd2) [color=blue, layers=other]
E_2 = intersect(ad2, be2) [label="E", label_angle=265, label_dist=12, layers=other]
em2 = segment(E_2, M_2) [color=purple, layers=other]
claim parallel(be2, cd2)
claim perpendicular(cd2, line(A_2, C_2))
claim collinear(A_2, D_2, E_2)

a2 = mark_angle(A_2, B_2, C_2) [color=purple, layers=emphasis]
e2 = mark_angle(B_2, E_2, M_2) [color=purple, layers=emphasis]
ebSeg = segment(E_2, B_2) [color=orange, width=2, layers=emphasis]
emSeg = segment(E_2, M_2) [color=orange, width=2, layers=emphasis]
