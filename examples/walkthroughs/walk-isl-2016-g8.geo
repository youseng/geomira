@version 2
@writeup "## ISL 2016 G8\n\nLet $A_1,B_1$ and $C_1$ be points on sides $BC,CA$ and $AB$ of an acute triangle $ABC$ respectively, such that $AA_1,BB_1$ and $CC_1$ are the internal angle bisectors of triangle $ABC$. Let $I$ be the incentre of triangle $ABC$, and $H$ be the orthocentre of triangle $A_1B_1C_1$.\n\nShow that $AH+BH+CH\\geqslant AI+BI+CI$.\n"
@title "ISL 2016 G8 · Bounding three distances by projections"
@layer distances [visible=true]
@layer project [visible=false]
@layer unit [visible=false]
@layer cone [visible=false]
@layer acute [visible=false]
@layer order [visible=false]
@layer side [visible=false]
@view step_1 [layers=main,distances,-project,-unit,-cone,-acute,-order,-side] [ask="Write X,Y,Z for A₁,B₁,C₁ and order A ≤ B ≤ C by symmetry. How does projecting AH onto AI bound AH from below?"] [note="Let u,v,w be the unit vectors from I toward A,B,C, respectively. Write d for vector IH. The projection of vector HA onto u is AI − u·d. A length is at least its signed projection, so AH ≥ AI − u·d. Similarly for B and C. Thus it suffices to show (u + v + w)·d ≤ 0. We need information about the direction of IH."]
@view step_2 [layers=main,-distances,-project,unit,-cone,-acute,-order,-side] [ask="We want (u + v + w)·d ≤ 0. The incenter has weights a,b,c equal to the opposite sides. Can we get a weighted sum of zero?"] [note="The triangles IBC, ICA, IAB have the same height to their respective bases, so their areas are proportional to a,b,c. The barycentric formula for I gives a·IA + b·IB + c·IC = 0 in vectors. Substituting lengths times unit directions, a·AI = 2R sin A · r/sin(A/2) = 4Rr cos(A/2), with R and r the circumradius and inradius. Thus pu + qv + sw = 0 for p,q,s equal to cos(A/2), cos(B/2), cos(C/2)."]
@view step_3 [layers=main,-distances,-project,unit,cone,-acute,-order,-side] [ask="We have pu + qv + sw = 0 with p ≥ q ≥ s. Eliminate v. Why would it help to put IH between directions u and −w?"] [note="Now u + v + w = (1 − p/q)u + (1 − s/q)w. The first coefficient is nonpositive, the second nonnegative. The sector from u to −w has angle 180° − ∠AIC = 90° − B/2, which is acute. A vector d in that sector has u·d ≥ 0 and w·d ≤ 0, as desired. To locate H, study the altitudes of XYZ."]
@view step_4 [layers=main,-distances,-project,-unit,-cone,acute,-order,-side] [ask="To locate H, show XYZ acute. Draw XD ∥ AB to AC and bisect ∠AXC at E on AC. Why does AX > XD put Y between A and E?"] [note="Since ∠XDA = 180° − A is obtuse, AX > XD. Thus AE/EC = AX/XC > XD/XC = AB/BC = AY/YC. Here we used the angle bisectors XE and BY and the parallel XD. Hence ∠AXY < ∠AXC/2. Switching B,C gives ∠AXZ < ∠AXB/2, so ∠YXZ < 90°. By cycling the vertices, XYZ is acute and H is inside it."]
@view step_5 [layers=main,-distances,-project,-unit,-cone,-acute,order,-side] [ask="H is inside XYZ. Let F = AX ∩ YZ. Which is longer, AY or AZ, and what does the altitude from X do at YZ?"] [note="The angle bisector theorem gives AY = bc/(a + c) and AZ = bc/(a + b). Since a ≤ b ≤ c, we have AY ≤ AZ. The foot L from X to YZ must be on the Z side of F or equal F. Indeed the projection of vector YZ along AX is (AZ − AY) cos(A/2) ≥ 0, so the projection of FX onto YZ points toward Z or is zero."]
@view step_6 [layers=main,-distances,-project,-unit,-cone,-acute,order,side] [ask="The foot L is toward Z from F. On which side of AI does H lie? Repeat the same comparison from C."] [note="Since H is between X and L, it lies on the B side of AI or on the line. At C we have CX = ab/(b + c) ≤ CY = ab/(a + c). Thus the perpendicular from Z to XY leans toward Y, placing H on the A side of CI or on CI itself. These two closed half-planes cut out exactly the sector bounded by u and −w."]
@view step_7 [layers=main,-distances,-project,unit,cone,-acute,-order,side] [ask="Thus IH is between u and −w. What are the signs of u·d and w·d? How do the projections now combine?"] [note="The sector is acute, giving u·d ≥ 0 and w·d ≤ 0, also true for d = 0. Since 1 − p/q ≤ 0 and 1 − s/q ≥ 0, it follows that (u + v + w)·d ≤ 0. Adding the three projection estimates yields AH + BH + CH ≥ AI + BI + CI."]
@view step_8 [layers=main,distances,project,-unit,-cone,-acute,-order,-side] [ask="When could equality hold in all three projection bounds?"] [note="Equality in a projection bound requires the vector to be parallel to the projecting direction, or zero. The three nonparallel bisectors therefore force H = I. Then AX is both a bisector at A and perpendicular to YZ, so AY = AZ and b = c. Cycling gives a = b = c. Conversely in an equilateral triangle the two centers coincide."]
# The orthocentre of the angle bisector feet

A = (3, 12)
B = (-4, 0)
C = (4, 0)
abc = polygon(A, B, C)
A_1 = intersect(bisector(B, A, C), line(B, C)) [label="X"]
B_1 = intersect(bisector(A, B, C), line(C, A)) [label="Y", label_angle=10, label_dist=8]
C_1 = intersect(bisector(A, C, B), line(A, B)) [label="Z"]
t = polygon(A_1, B_1, C_1) [color=gray]
I = incenter(A, B, C) [color=teal]
H = orthocenter(A_1, B_1, C_1) [color=blue, label_angle=140, label_dist=6]
s_1 = segment(A, A_1) [color=teal]
s_2 = segment(B, B_1) [color=teal]
s_3 = segment(C, C_1) [color=teal]
s_4 = segment(A, H) [color=blue, layers=distances]
s_5 = segment(B, H) [color=blue, layers=distances]
s_6 = segment(C, H) [color=blue, layers=distances]

projection = segment(H, foot(H, A, I)) [color=purple, layers=project]
highlight = segment(A, foot(H, A, I)) [color=orange, layers=project]

ua = segment(I, homothety(A, I, 1/dist(I, A))) [color=orange, layers=unit]
vb = segment(I, homothety(B, I, 1/dist(I, B))) [color=orange, layers=unit]
wc = segment(I, homothety(C, I, 1/dist(I, C))) [color=orange, layers=unit]
unitRing = circle(I, 1) [color=gray, dash=dashed, layers=unit]
ih = segment(I, H) [color=purple, layers=unit]

iaRay = ray(I, A) [color=orange, layers=cone]
opposite = ray(I, reflect(C, I)) [color=purple, layers=cone]

D = intersect(parallel(A_1, line(A, B)), line(A, C)) [color=orange, layers=acute]
E = intersect(bisector(A, A_1, C), line(A, C)) [color=purple, layers=acute]
xd = segment(A_1, D) [color=orange, layers=acute]
xe = segment(A_1, E) [color=purple, layers=acute]
xy = segment(A_1, B_1) [color=blue, layers=acute]

F = intersect(line(A, A_1), line(B_1, C_1)) [color=orange, label_angle=25, label_dist=8, layers=order]
L = foot(A_1, B_1, C_1) [color=purple, layers=order]
xl = segment(A_1, L) [color=purple, layers=order]
zy = segment(C_1, B_1) [color=blue, layers=order]
az = segment(A, C_1) [color=orange, layers=order]
ay = segment(A, B_1) [color=teal, layers=order]

second = segment(C_1, foot(C_1, A_1, B_1)) [color=purple, layers=side]
cx = segment(C, A_1) [color=teal, layers=side]
cy = segment(C, B_1) [color=orange, layers=side]
