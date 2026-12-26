@version 2
@writeup "## ISL 2025 G2\n\nLet $ABC$ be an acute-angled triangle. Let $I_B$ and $I_C$ be the excentres of triangle $ABC$ opposite $B$ and $C$, respectively. Let $E$ be a point on line $BA$ such that $\\angle EI_BB=90^\\circ$. Let $F$ be a point on line $CA$ such that $\\angle CI_CF=90^\\circ$. Let the circle with centre $I_B$ and radius $I_BE$ intersect the segment $I_BB$ at $X$. Let the circle with centre $I_C$ and radius $I_CF$ intersect the segment $I_CC$ at $Y$.\n\nProve that $BY$ is perpendicular to $CX$. The excentre of a triangle $ABC$ opposite vertex $B$ is the centre of the circle that is tangent to line segment $AC$, to ray $BA$ beyond $A$, and to ray $BC$ beyond $C$. The excentre opposite $C$ is similarly defined.\n"
@title "ISL 2025 G2 · Finding a scaled quarter-turn"
@layer cross [visible=false]
@layer circle [visible=false]
@layer alignment [visible=false]
@layer radii [visible=false]
@layer result [visible=false]
@view centers [layers=main,-cross,-circle,-alignment,-radii,-result] [ask="Call the excenters U = I_B and V = I_C. At B and C, which internal and external angle bisectors give right angles?"] [note="UB bisects the interior angle at B, while VB bisects its exterior angle. They are perpendicular. Likewise UC is perpendicular to VC. These two right angles invite a circle with diameter UV. At A the two excenters lie on the same exterior bisector, on opposite sides of A."]
@view turn [layers=main,cross,circle,-alignment,-radii,-result] [ask="B and C lie on the circle with diameter UV. Which two sides of triangle BVY are perpendicular to sides of XUC?"] [note="UX follows UB and VY follows VC. Hence VB is perpendicular to UX, and VY to UC. To relate the remaining sides BY and XC by a quarter-turn, we still need a common scale factor and consistent orientation."]
@view parallel [layers=main,cross,-circle,alignment,-radii,-result] [ask="VB ⟂ UX and VY ⟂ UC. Which parallels supplied by E and F can compare the side lengths?"] [note="UE and VB are both perpendicular to UB. VF and UC are both perpendicular to VC. Use A as the center of two similarities since A,B,E and A,C,F are collinear and U,A,V share the exterior bisector."]
@view ratio [layers=main,cross,-circle,alignment,radii,-result] [ask="UE ∥ VB and VF ∥ UC. Which single ratio at A equals both VB/UX and VY/UC?"] [note="Triangles AVB and AUE are similar, so VB/UE = AV/AU. Triangles AVF and AUC are similar, so VF/UC = AV/AU. Substitute UX = UE and VY = VF from the two given circles. This gives VB/UX = VY/UC."]
@view orientation [layers=main,cross,circle,-alignment,-radii,-result] [ask="VB/UX = VY/UC. Why do the two perpendicular pairs turn the same way?"] [note="The chord BC subtends equal directed angles at V and U. These excenters are both on the A side of BC. Thus the actual turns from VB to VY and from UX to UC are equal, with the same sign. This rules out a reflection in the similarity."]
@view apply [layers=main,cross,-circle,-alignment,-radii,result] [ask="The same scaled quarter-turn sends VB to UX and VY to UC. Where does it send BY?"] [note="The direct similarity sending V to U with factor AU/AV and that quarter-turn takes B to X and Y to C. It sends BY to XC, giving BY ⟂ CX. As a check, XC/BY must also equal AU/AV."]
@view check [layers=main,-cross,-circle,-alignment,radii,result] [ask="XC/BY = AU/AV as well. Would two pairs of perpendicular sides alone force the last right angle?"] [note="No. Keeping one ray and changing the length along it preserves the two perpendicularities but changes the third side’s direction. Here the equal radii and the parallels at E and F supplied exactly the missing scale condition."]
# Two excentres and perpendiculars

A = (1, 6) [label_angle=150, label_dist=10]
B = (-4, 0)
C = (4, 0)
abc = polygon(A, B, C)
I_B = excenter(B, A, C) [color=blue]
I_C = excenter(C, A, B) [color=teal]
E = intersect(line(B, A), perp(I_B, line(I_B, B)))
F = intersect(line(C, A), perp(I_C, line(I_C, C)))
u = circle(I_B, E) [color=blue]
v = circle(I_C, F) [color=teal]
X = intersect(line(I_B, B), u, near(B))
Y = intersect(line(I_C, C), v, near(C))
s_1 = segment(A, E) [color=gray, dash=dashed]
s_2 = segment(A, F) [color=gray, dash=dashed]
s_3 = segment(I_B, E) [color=blue]
s_4 = segment(I_B, B) [color=blue]
s_5 = segment(I_C, F) [color=teal]
s_6 = segment(I_C, C) [color=teal]
s_7 = segment(B, Y) [color=purple, layers=result]
s_8 = segment(C, X) [color=purple, layers=result]

bv = segment(B, I_C) [color=orange, layers=cross]
cu = segment(C, I_B) [color=orange, layers=cross]
rB = mark_right(I_C, B, I_B) [layers=cross]
rC = mark_right(I_C, C, I_B) [layers=cross]

aux = circle(midpoint(I_B, I_C), I_B) [color=purple, dash=dashed, layers=circle]

uv = segment(I_B, I_C) [color=purple, dash=dashed, layers=alignment]
rU = mark_right(E, I_B, B) [layers=alignment]
rV = mark_right(F, I_C, C) [layers=alignment]

a1 = mark_segment(I_B, E) [color=blue, layers=radii]
a2 = mark_segment(I_B, X) [color=blue, layers=radii]
b1 = mark_segment(I_C, F, 2) [color=teal, layers=radii]
b2 = mark_segment(I_C, Y, 2) [color=teal, layers=radii]

rt = mark_right(B, intersect(line(B, Y), line(C, X)), C) [color=purple, layers=result]
