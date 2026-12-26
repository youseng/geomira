@version 2
@writeup "## RMM 2015 P4\n\nLet $ABC$ be a triangle, and let $D$ be the point where the incircle meets side $BC$. Let $J_{b}$ and $J_{c}$ be the incentres of the triangles $ABD$ and $ACD$, respectively. Prove that the circumcentre of the triangle $AJ_{b}J_{c}$ lies on the angle bisector of $\\angle BAC$.\n"
@title "RMM 2015 P4 · Find one contact shared by two incircles"
@layer contacts [visible=false]
@layer left [visible=false]
@layer right [visible=false]
@layer chord [visible=false]
@layer centre [visible=false]
@layer answer [visible=false]
@view read [layers=main,-contacts,-left,-right,-chord,-centre,-answer] [ask="The incentres lie on opposite sides of AD. Where do the two smaller incircles touch AD? Start by comparing tangent lengths."] [note="Let the incircle of ABC touch AB at F and AC at E. We know BF=BD, CE=CD and AF=AE. Name the contacts on AD of the two smaller circles X and Y, one from each triangle."]
@view length [layers=main,contacts,left,-right,-chord,-centre,-answer] [ask="In ABD let X be the contact on AD. Why is 2DX=DA+DB−AB? Which length can replace AB−DB?"] [note="Write the three sides as sums of tangent lengths from their endpoints. Adding the sides at D and subtracting the opposite side leaves twice the tangent length DX. Since BF=BD, we have AB−DB=AF. Hence 2DX=DA−AF."]
@view same [layers=main,contacts,left,right,-chord,-centre,-answer] [ask="The same formula gives 2DY=DA−AE. Thus X=Y. What does this tell us about the line joining J_b and J_c?"] [note="Both circles have a radius to their common contact perpendicular to AD. Thus J_b,X,J_c are collinear and X lies between the incentres. We can now convert angles at either centre into angles at A."]
@view complement [layers=main,-contacts,left,right,chord,-centre,-answer] [ask="Write u=½∠BAD and v=½∠DAC. The two angle bisectors give ∠J_bAJ_c=u+v. What is ∠AJ_cJ_b?"] [note="The right triangle AXJ_c gives ∠AJ_cJ_b=90°−v. Similarly the angle at J_b is 90°−u. The triangle AJ_bJ_c is acute since u+v is half the angle at A of the original triangle."]
@view centre [layers=main,-contacts,-left,-right,chord,centre,-answer] [ask="The circumcentre K is inside the acute triangle. Which angle at K is twice ∠AJ_cJ_b? Use the isosceles triangle AKJ_b."] [note="The central angle ∠AKJ_b is 180°−2v. Since KA=KJ_b we obtain ∠J_bAK=v. This supplies exactly the half-angle from the other side of AD."]
@view finish [layers=main,-contacts,-left,-right,chord,centre,answer] [ask="So ∠BAK=u+v=½∠BAC. Would this argument work for every point D on BC?"] [note="The contact coincidence requires AB−BD=AC−CD. Together with BD+CD=BC that fixes D uniquely at the incircle contact. This is the role of the first incircle."]
# Two incentres on opposite sides of AD

A = (-2, 5)
B = (-5, 0)
C = (5, 0)
abc = polygon(A, B, C)
I = incenter(A, B, C) [hidden]
ω = incircle(A, B, C) [color=gray]
D = foot(I, B, C)
s = segment(A, D)
J_b = incenter(A, B, D)
J_c = incenter(A, C, D)
u = incircle(A, B, D) [color=teal, dash=dashed, layers=left]
v = incircle(A, C, D) [color=teal, dash=dashed, layers=right]
K = circumcenter(A, J_b, J_c) [color=blue, layers=centre]
k = circumcircle(A, J_b, J_c) [color=blue, layers=centre]
h = bisector(B, A, C) [color=purple, layers=answer]

F = foot(I, A, B) [color=orange, layers=contacts]
E = foot(I, A, C) [color=orange, layers=contacts]
af = segment(A, F) [color=orange, layers=contacts]
ae = segment(A, E) [color=orange, layers=contacts]

X = foot(J_b, A, D) [color=purple, layers=left]
bx = segment(J_b, X) [color=teal, layers=left]
claim dist(B, F) = dist(B, D)

cx = segment(J_c, X) [color=blue, layers=right]
claim on(X, v)
claim collinear(J_b, X, J_c)
claim perpendicular(line(J_b, J_c), s)

bb = segment(A, J_b) [color=teal, layers=chord]
cc = segment(A, J_c) [color=blue, layers=chord]
chord0 = segment(J_b, J_c) [color=purple, layers=chord]

ka = segment(K, A) [color=orange, layers=centre]
kb = segment(K, J_b) [color=orange, layers=centre]

claim on(K, h)
