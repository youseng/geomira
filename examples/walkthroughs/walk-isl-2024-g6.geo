@version 2
@writeup "## ISL 2024 G6\n\nLet $ABC$ be an acute triangle with $AB<AC$, and let $\\Gamma$ be the circumcircle of $ABC$. Points $X$ and $Y$ lie on $\\Gamma$ so that $XY$ and $BC$ intersect on the external angle bisector of $\\angle BAC$. Suppose that the tangents to $\\Gamma$ at $X$ and $Y$ intersect at a point $T$ on the same side of $BC$ as $A$, and that $TX$ and $TY$ intersect $BC$ at $U$ and $V$, respectively. Let $J$ be the centre of the excircle of triangle $TUV$ opposite the vertex $T$.\n\nProve that $AJ$ bisects $\\angle BAC$.\n"
@title "ISL 2024 G6 · Aligning three centers of dilation"
@layer bisect [visible=false]
@layer tangents [visible=false]
@layer pole [visible=false]
@layer axis [visible=false]
@layer radii [visible=false]
@layer result [visible=false]
@view step_1 [layers=main,-bisect,-tangents,-pole,-axis,-radii,-result] [ask="In the pictured case U and V flank BC. Where does the internal angle bisector from A meet Γ again?"] [note="Use the configuration in which the rays TU and TV enclose the circle, as pictured. Call the second point M and write K = AM ∩ BC. Equal inscribed angles give MB = MC. Our goal becomes collinearity of M, K and J, with both centers below BC."]
@view step_2 [layers=main,bisect,tangents,-pole,-axis,-radii,-result] [ask="M is the arc midpoint opposite A. The tangents at B and C meet at D. Why is M the incenter of DBC?"] [note="Since ABC is acute, D is on the far side of BC from A. The tangent–chord theorem gives ∠DBC = ∠BAC, and ∠MBC = ∠MAC = ∠BAC/2. Likewise CM bisects ∠BCD. Thus the incircle of DBC has center M. This supplies another circle tangent to BC on the same side as the given excircle."]
@view step_3 [layers=main,bisect,tangents,pole,-axis,-radii,-result] [ask="Write O for the center of Γ. Both BC and XY pass through L. Which straight line must contain D and T?"] [note="Use O as vector origin and R as the radius. For a contact point X, OX ⟂ TX gives X·T = R². The same holds for Y, hence for every point of XY, including L. The contacts B and C give L·D = R² too. Thus both D and T lie on the line of points Z satisfying L·Z = R²."]
@view step_4 [layers=main,bisect,-tangents,pole,axis,-radii,-result] [ask="The line DT has equation L·Z = R² with origin O. How do the two bisectors at A put K on this line?"] [note="Take horizontal coordinates along BC measured from its midpoint, with B at −b and C at b. Denote the coordinates of K and L by k and ℓ. Internal and external bisectors give (b + k)/(b − k) = (ℓ + b)/(ℓ − b), hence kℓ = b². If O is height h above BC, the dot product with origin O is L·K = ℓk + h² = b² + h² = R². Thus T, K, D are collinear."]
@view step_5 [layers=main,bisect,tangents,-pole,axis,radii,-result] [ask="D and T are centers of dilation from Γ to two tangent circles. Where is the third center of dilation?"] [note="From D the two tangent rays touch Γ and the incircle centered at M. From T they touch Γ and the excircle centered at J. Both are positive dilations. The external center between the last two circles lies on MJ and on their common tangent BC. Monge’s theorem places it on DT. The next step derives exactly this instance."]
@view step_6 [layers=main,bisect,-tangents,-pole,axis,radii,-result] [ask="Call the two tangent circles’ radii m at M and j at J. How do the two vector identities eliminate O?"] [note="Use position vectors. The dilation equations are (R − m)D = RM − mO and (R − j)T = RJ − jO. Multiply the first by j, the second by m, then subtract. Dividing by R(j − m) expresses H = (jM − mJ)/(j − m) as an affine combination of D and T. If m = j, subtraction instead forces DT ∥ MJ ∥ BC, impossible since D and T are on opposite sides of BC."]
@view step_7 [layers=main,bisect,-tangents,-pole,axis,radii,result] [ask="The point H on DT is (jM − mJ)/(j − m). Why must it equal K, and what does that give for AJ?"] [note="M and J have signed heights −m and −j above BC. The height of H is zero, so H = DT ∩ BC = K. The same formula puts H on MJ. Thus J lies on AM. Since J lies beyond BC from A, the ray AJ is the internal bisector. Ask which part of the argument used the contact chord XY. It placed T on the fixed line DK."]
# Two tangents through a point above the base

A = (-3.4, 6.3)
B = (-4, 0)
C = (4, 0)
abc = polygon(A, B, C)
Γ = circumcircle(A, B, C) [color=blue, label="Γ"]
L = intersect(ext_bisector(B, A, C), line(B, C))
X = on(Γ, 55)
Y = intersect(line(L, X), Γ, other(X)) [label_angle=210, label_dist=7]
T = intersect(tangent(X, Γ), tangent(Y, Γ))
U = intersect(line(T, X), line(B, C))
V = intersect(line(T, Y), line(B, C))
J = excenter(T, U, V)
D = intersect(tangent(B, Γ), tangent(C, Γ)) [color=purple, layers=bisect]
m = line(B, C) [color=gray]
s_1 = segment(A, L) [color=gray, dash=dashed]
s_2 = segment(L, X) [color=gray, dash=dashed]
s_3 = segment(L, Y) [color=gray, dash=dashed]
x = line(T, X) [color=teal]
y = line(T, Y) [color=teal]
s_4 = segment(A, J) [color=purple, layers=result]

M = arc_midpoint(Γ, B, C) [color=blue, layers=bisect]
K = intersect(line(A, M), m) [color=orange, label_angle=139, label_dist=8, layers=bisect]
am = segment(A, M) [color=orange, layers=bisect]
mb = segment(M, B) [color=blue, layers=bisect]
mc = segment(M, C) [color=blue, layers=bisect]

db = tangent(B, Γ) [color=gray, layers=tangents]
dc = tangent(C, Γ) [color=gray, layers=tangents]

O = circumcenter(A, B, C) [color=blue, layers=pole]
ol = segment(O, L) [color=blue, dash=dashed, layers=pole]
ox = segment(O, X) [color=blue, layers=pole]
ob = segment(O, B) [color=blue, layers=pole]

dt = line(T, D) [color=purple, dash=dashed, layers=axis]

insideD = incircle(D, B, C) [color=blue, layers=radii]
outsideT = arc(foot(J, x), foot(J, m), foot(J, y)) [color=orange, layers=radii]
mjRad = segment(M, foot(M, m)) [color=blue, layers=radii]
jtRad = segment(J, foot(J, m)) [color=orange, layers=radii]
jo = segment(J, circumcenter(A, B, C)) [color=teal, layers=radii]
mo = segment(M, circumcenter(A, B, C)) [color=blue, layers=radii]

m_BAJ = mark_angle(B, A, J) [color=orange, layers=result]
m_JAC = mark_angle(J, A, C) [color=orange, layers=result]
