@version 2
@writeup "## USA TST 2020 P2\n\nTwo circles $\\Gamma_1$ and $\\Gamma_2$ have common external tangents $\\ell_1$ and $\\ell_2$ meeting at $T$. Suppose $\\ell_1$ touches $\\Gamma_1$ at $A$ and $\\ell_2$ touches $\\Gamma_2$ at $B$. A circle $\\Omega$ through $A$ and $B$ intersects $\\Gamma_1$ again at $C$ and $\\Gamma_2$ again at $D$, such that quadrilateral $ABCD$ is convex. Suppose lines $AC$ and $BD$ meet at point $X$, while lines $AD$ and $BC$ meet at point $Y$. Show that $T, X, Y$ are collinear.\n"
@title "USA TST 2020 P2 · Two ways to divide one side"
@layer first [visible=false]
@layer pair [visible=false]
@layer contact [visible=false]
@layer centre [visible=false]
@layer result [visible=false]
@view step_1 [layers=main,-first,-pair,-contact,-centre,-result] [ask="If the lines XT and XY cut segment AB at the same ratio, why will that finish the problem?"] [note="The ratio AZ/ZB at the cut Z of a line XW with AB equals [XAW]/[XBW] in ordinary areas, by taking bases on XW. For XT the cut is internal since X is inside both circles and hence inside angle ATB. For XY it is internal since Y is on the extensions of opposite sides AD,BC. Indeed A,D lie on one ray from Y and B,C on another, with X strictly between the rays."]
@view step_2 [layers=main,first,-pair,-contact,-centre,-result] [ask="Start with Y. How can the common chord CD compare the sines of ∠XAY and ∠XBY?"] [note="Lines AX,AY point along AC,AD, while BX,BY point along BD,BC. The two angles therefore have equal sines by the inscribed angles on CD, allowing supplements. Thus [XAY]/[XBY] = XA·AY/(XB·BY). We need one more relation to remove Y."]
@view step_3 [layers=main,first,pair,-contact,-centre,-result] [ask="Which similar triangles at Y show AY/BY = AC/BD?"] [note="Compare YAC and YBD. The angles at Y coincide and the angles at A and B agree by chord CD. The orders along both rays agree by convexity, so either both angles use the inscribed angles or both their supplements. Thus AY/BY = AC/BD, giving the area ratio XA·AC/(XB·BD)."]
@view step_4 [layers=main,-first,-pair,contact,-centre,-result] [ask="Now turn to T. Let the two radii be r,s. Why does [XAT] equal XA·TA·AC/(4r)?"] [note="The angle between AX and AT is the tangent–chord angle for chord AC of the first circle. Its sine is AC/(2r) by the extended sine rule. Multiply by half the product XA·TA to obtain the area. Likewise [XBT] = XB·TB·BD/(4s)."]
@view step_5 [layers=main,-first,-pair,contact,centre,-result] [ask="The extra factors are TA/r and TB/s. Why do the two common external tangents make them equal?"] [note="The two centres lie on the same bisector ray of the angle at T. Joining each centre to its contact gives two right triangles with the same acute angle at T. They are similar, giving TA/r = TB/s. Thus [XAT]/[XBT] = XA·AC/(XB·BD)."]
@view step_6 [layers=main,first,-pair,-contact,-centre,result] [ask="The two area ratios coincide. How does this identify the entire line through X?"] [note="Both lines meet AB in the same positive division ratio. Such an internal point is unique. Since X is off AB, the lines coincide, so T,X,Y are collinear. Concyclicity handled Y and the two tangencies handled T."]
# Two external tangents and an auxiliary circle
# Vary the smaller or larger radius with the point beyond V. Keep two external tangents, a finite T and ABCD convex.
# Source: https://web.evanchen.cc/exams/IMO-2020-TST.pdf

U = (-3, 0) [layers=centre]
V = (3, 0) [layers=centre]
Γ_1 = circle(U, 6) [color=blue]
R_0 = on(ray(V, reflect(U, V)), 17/24) [label="", color=teal]
Γ_2 = circle(V, R_0) [color=teal]
l_1 = tangent(Γ_1, Γ_2, along(-), orient(+)) [color=gray, label="ℓ_1", label_angle=23, label_dist=26]
l_2 = tangent(Γ_1, Γ_2, along(-), orient(-)) [color=gray, label="ℓ_2", label_angle=335, label_dist=51]
T = intersect(l_1, l_2)
A = foot(U, l_1) [label_angle=135]
B = foot(V, l_2)
name_1 = text(rotate(A, U, 94), "Γ₁") [color=blue, label_angle=165, label_dist=15]
name_2 = text(rotate(B, V, 89), "Γ₂") [color=teal, label_angle=20, label_dist=15]
axis = perp_bisector(A, B) [color=gray, dash=dashed]
L = on(axis, 1/2) [label=""]
Ω = circle(L, A) [color=purple, label="Ω"]
C = intersect(Ω, Γ_1, other(A))
D = intersect(Ω, Γ_2, other(B)) [label_angle=350, label_dist=6]
q = polygon(A, B, C, D)
ac = segment(A, C)
bd = segment(B, D)
X = intersect(ac, bd) [label_angle=90, label_dist=6]
Y = intersect(line(A, D), line(B, C))
dy = segment(D, Y) [color=gray]
cy = segment(C, Y) [color=gray]
ty = line(T, Y) [color=purple, layers=result]
# Move the center of Ω along the perpendicular bisector of AB.

ry_XY = segment(X, Y) [color=orange, layers=first]
ry_YA = segment(Y, A) [color=orange, layers=first]
ry_YB = segment(Y, B) [color=orange, layers=first]

diag_AC = segment(A, C) [color=purple, layers=pair]
diag_BD = segment(B, D) [color=purple, layers=pair]

rt_XT = segment(X, T) [color=orange, layers=contact]
rt_TA = segment(T, A) [color=orange, layers=contact]
rt_TB = segment(T, B) [color=orange, layers=contact]

rad_UA = segment(U, A) [color=teal, layers=centre]
rad_VB = segment(V, B) [color=teal, layers=centre]
rad_TU = segment(T, U) [color=teal, layers=centre]
rad_TV = segment(T, V) [color=teal, layers=centre]
r_UAT = mark_right(U, A, T) [color=teal, layers=centre]
r_VBT = mark_right(V, B, T) [color=teal, layers=centre]

Z = intersect(line(T, X), line(A, B)) [color=orange, label_angle=25, label_dist=10, layers=result]
res_TX = segment(T, X) [color=purple, layers=result]
res_TZ = segment(T, Z) [color=purple, layers=result]
