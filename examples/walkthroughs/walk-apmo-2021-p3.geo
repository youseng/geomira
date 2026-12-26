@version 2
@writeup "## APMO 2021 P3\n\nLet $ABCD$ be a cyclic convex quadrilateral and $\\Gamma$ be its circumcircle. Let $E$ be the intersection of the diagonals $AC$ and $BD$, let $L$ be the center of the circle tangent to sides $AB, BC$, and $CD$, and let $M$ be the midpoint of the arc $BC$ of $\\Gamma$ not containing $A$ and $D$. Prove that the excenter of triangle $BCE$ opposite $E$ lies on the line $LM$.\n"
@title "APMO 2021 P3 · Compare two cuts of the same base"
@layer angles [visible=false]
@layer outer [visible=false]
@layer first [visible=false]
@layer second [visible=false]
@layer axis [visible=false]
@view know [layers=main,-angles,-outer,-first,-second,-axis] [ask="Call the excentre J. Which bisectors locate L and J from B and C? Be careful about the external ones."] [note="L lies on the internal bisectors of ABC and BCD since the contacts are on the sides. J lies on the external bisectors of EBC and ECB. The arc midpoint M gives equal angles MBC and BCM. Call both γ."]
@view name [layers=main,angles,-outer,-first,-second,-axis] [ask="Let α = ∠CBL and β = ∠BCL. How large are ∠DBC and ∠BCA in terms of α, β and γ?"] [note="The angle subtending arc BMC is 2γ at either A or D. Triangle BCD gives ∠DBC = 180° − 2β − 2γ. Similarly triangle ABC gives ∠BCA = 180° − 2α − 2γ."]
@view reverse [layers=main,angles,outer,-first,-second,-axis] [ask="Hence ∠CBJ = β + γ and ∠BCJ = α + γ. Subtract the equal angles at the arc midpoint’s base. What swaps?"] [note="We obtain ∠MBJ = β and ∠MCJ = α. Compare these with ∠MBL = γ + α and ∠MCL = γ + β. We want to show that lines ML and MJ cut BC in the same ratio."]
@view ratio [layers=main,-angles,-outer,first,-second,-axis] [ask="If ML meets BC at T, express BT/TC as a ratio of areas with vertex L. Where do the equal lengths BM and CM help?"] [note="The triangles BML and CML share base ML. Their heights have ratio BT/TC. Computing the areas at B and C and cancelling BM = CM gives BL sin(γ+α) divided by CL sin(γ+β). The sine rule in BLC gives BL/CL = sin β/sin α."]
@view repeat [layers=main,-angles,-outer,-first,second,-axis] [ask="Repeat with J. How do ∠MBJ and ∠MCJ enter the area ratio, and what does BJ/CJ become?"] [note="For MJ the ratio is BJ sin β divided by CJ sin α. In BJC, the sine rule gives BJ/CJ = sin(γ+α)/sin(γ+β). The product of the same two factors reappears in reverse order."]
@view order [layers=main,-angles,-outer,first,second,-axis] [ask="Both lines give the same area ratio. How do we exclude one intersection being external to BC?"] [note="L is in the wedge between MB and MC since the angles at B and C of BLC are acute and L is above BC. J is across MB from C and across MC from B since the exterior bisectors turn farther than γ. Thus both lines meet the open segment BC."]
@view finish [layers=main,-angles,-outer,-first,-second,axis] [ask="The ratio identifies just one point on segment BC. Can you recognise the same proof using an isogonal pair?"] [note="Both lines pass through that point and M, hence they coincide. Reflect L across the perpendicular bisector of BC. Its image and J have isogonal lines at B and C of triangle BMC. The matching area ratios are a direct proof of the resulting alignment at M."]
# A three-side contact circle and an arc midpoint

O = (0, 0) [hidden]
Γ = circle(O, 5) [color=blue, label="Γ"]
A = on(Γ, 111)
B = on(Γ, 218)
C = on(Γ, 287)
D = on(Γ, 71)
q = polygon(A, B, C, D)
s_1 = segment(A, C) [color=gray]
s_2 = segment(B, D) [color=gray]
E = intersect(s_1, s_2)
L = intersect(bisector(A, B, C), bisector(B, C, D))
u = circle(L, foot(L, B, C)) [color=teal]
M = intersect(perp_bisector(B, C), Γ, opposite_side(A, line(B, C))) [label_angle=210]
J = excenter(E, B, C)
m = line(L, M) [color=purple, layers=axis]

bl = segment(B, L) [color=blue, layers=angles]
cl = segment(C, L) [color=blue, layers=angles]
bm = segment(B, M) [color=orange, layers=angles]
cm = segment(C, M) [color=orange, layers=angles]

bj = segment(B, J) [color=purple, layers=outer]
cj = segment(C, J) [color=purple, layers=outer]

T = intersect(line(L, M), line(B, C)) [color=orange, layers=first]
left = polygon(B, M, L) [color=teal, layers=first]
right = polygon(C, M, L) [color=blue, layers=first]

a = polygon(B, M, J) [color=teal, layers=second]
b = polygon(C, M, J) [color=blue, layers=second]
jt = segment(J, intersect(line(M, J), line(B, C))) [color=purple, layers=second]

claim BM = CM
claim ∠MBJ = ∠BCL
claim ∠MCJ = ∠CBL
claim collinear(M, L, J)
