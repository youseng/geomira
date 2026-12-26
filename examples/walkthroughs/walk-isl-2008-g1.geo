@version 2
@writeup "## ISL 2008 G1\n\nIn an acute-angled triangle $ABC$, point $H$ is the orthocentre and $A_0$, $B_0$, $C_0$ are the midpoints of the sides $BC$, $CA$, $AB$, respectively. Consider three circles passing through $H$: $\\omega_a$ around $A_0$, $\\omega_b$ around $B_0$ and $\\omega_c$ around $C_0$. The circle $\\omega_a$ intersects the line $BC$ at $A_1$ and $A_2$; $\\omega_b$ intersects $CA$ at $B_1$ and $B_2$; $\\omega_c$ intersects $AB$ at $C_1$ and $C_2$.\n\nShow that the points $A_1$, $A_2$, $B_1$, $B_2$, $C_1$, $C_2$ lie on a circle.\n"
@title "ISL 2008 G1 · A single radius for six points"
@layer all [visible=true]
@layer pairs [visible=true]
@layer axes [visible=false]
@layer focus [visible=false]
@layer opposite [visible=false]
@layer median [visible=false]
@layer goal [visible=false]
@view step_1 [layers=main,all,pairs,-axes,-focus,-opposite,-median,-goal] [ask="Write A₀,B₀,C₀ for the side midpoints. If all six points lie on a circle, where must its center be?"] [note="The perpendicular bisector of A₁A₂ is the perpendicular bisector of BC since the two segments have the same midpoint A₀ and lie on the same line. Apply the same argument to B₁B₂ and C₁C₂. These three bisectors meet at O, the circumcenter of ABC."]
@view step_2 [layers=main,all,pairs,axes,-focus,-opposite,-median,-goal] [ask="O is the only possible center. Use the right triangle OA₀A₁ to express OA₁² without A₁."] [note="We have OA₁² = OA₀² + A₀A₁² = OA₀² + A₀H², since A₀A₁ and A₀H are radii of the same blue circle. The expression also gives OA₂². The question is why it takes the same value at each side midpoint."]
@view step_3 [layers=main,-all,pairs,-axes,focus,-opposite,-median,-goal] [ask="OA₁² = OA₀² + HA₀². Which point T makes A₀ the midpoint of HT, so this sum belongs to a median formula?"] [note="Try T opposite A on the circumcircle of ABC. The diameter AT gives two right angles at B and C, while the orthocenter gives two more perpendiculars. Use these to locate the midpoint of HT."]
@view step_4 [layers=main,-all,-pairs,-axes,focus,opposite,-median,-goal] [ask="AT is a diameter. Why is HBTC a parallelogram, and what does that say about HT?"] [note="We have BT ⟂ AB and CH ⟂ AB, so BT ∥ CH. Similarly CT ⟂ AC and BH ⟂ AC, so CT ∥ BH. Therefore the diagonals HT and BC of HBTC bisect each other at A₀. Equivalently, the point reflection of H in A₀ is the antipode of A."]
@view step_5 [layers=main,-all,-pairs,-axes,focus,opposite,median,-goal] [ask="Apply the median identity in OHT. Can the result depend on which vertex supplied T?"] [note="Because A₀ is the midpoint of HT, the parallelogram law gives OH² + OT² = 2(OA₀² + HA₀²). This identity holds even for a degenerate triangle OHT. If R is the circumradius of ABC, then OT = R. Thus OA₁² = OA₂² = (OH² + R²)/2. Neither term depends on A."]
@view step_6 [layers=main,all,-pairs,-axes,-focus,-opposite,-median,goal] [ask="Each pair has squared distance (OH² + R²)/2 from O. What makes the same circle work for all three pairs?"] [note="Repeat the diameter and midpoint construction with B and C as the starting vertices. The center O and the squared radius stay unchanged, so all six points belong to one circle. For an equilateral triangle H = O and the radius reduces to R/√2."]
# Three circles through the orthocentre

A = (-1.8, 5.6)
B = (-4, 0)
C = (4, 0)
abc = polygon(A, B, C)
H = orthocenter(A, B, C) [label_angle=185, label_dist=8]
O = circumcenter(A, B, C) [color=orange, layers=axes,focus,goal]
A_0 = midpoint(B, C)
B_0 = midpoint(C, A)
C_0 = midpoint(A, B) [label_angle=275, label_dist=6]
ω_a = circle(A_0, H) [color=blue, layers=pairs]
ω_b = circle(B_0, H) [color=teal, layers=pairs]
ω_c = circle(C_0, H) [color=purple, layers=pairs]
A_1 = intersect(line(B, C), ω_a, near(B)) [label_angle=50, label_dist=8, layers=all,focus]
A_2 = intersect(line(B, C), ω_a, other(A_1)) [layers=all]
B_1 = intersect(line(C, A), ω_b, near(C)) [layers=all]
B_2 = intersect(line(C, A), ω_b, other(B_1)) [layers=all]
C_1 = intersect(line(A, B), ω_c, near(A)) [layers=all]
C_2 = intersect(line(A, B), ω_c, other(C_1)) [label_angle=180, label_dist=8, layers=all]

first = perp_bisector(B, C) [color=blue, layers=axes]
second = perp_bisector(C, A) [color=teal, layers=axes]
third = perp_bisector(A, B) [color=purple, layers=axes]

axisA = segment(O, A_0) [color=orange, layers=focus]
ha = segment(H, A_0) [color=blue, layers=focus]
oa = segment(O, A_1) [color=orange, layers=focus]
r = mark_right(O, A_0, A_1) [color=orange, layers=focus]

gamma = circumcircle(A, B, C) [color=gray, layers=opposite]
T = reflect(A, O) [color=purple, layers=opposite]
at = segment(A, T) [color=purple, dash=dashed, layers=opposite]
ht = segment(H, T) [color=teal, layers=opposite]
c_HB = segment(H, B) [color=purple, layers=opposite]
c_BT = segment(B, T) [color=purple, layers=opposite]
c_TC = segment(T, C) [color=purple, layers=opposite]
c_CH = segment(C, H) [color=purple, layers=opposite]

c_OH = segment(O, H) [color=orange, layers=median]
c_OT = segment(O, T) [color=orange, layers=median]

common = circle(O, A_1) [color=orange, layers=goal]
r_OA_1 = segment(O, A_1) [color=orange, layers=goal]
r_OB_1 = segment(O, B_1) [color=orange, layers=goal]
r_OC_1 = segment(O, C_1) [color=orange, layers=goal]
