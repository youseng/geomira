@version 2
@writeup "## USA TST 2025 P3\n\nLet $A_1A_2\\dotsm A_{2025}$ be a convex 2025-gon, and let $A_i = A_{i+2025}$ for all integers $i$. Distinct points $P$ and $Q$ lie in its interior such that $\\angle A_{i-1}A_iP = \\angle QA_iA_{i+1}$ for all $i$. Define points $P^{j}_i$ and $Q^{j}_i$ for integers $i$ and positive integers $j$ as follows:\n\n- For all $i$, $P^1_i = Q^1_i = A_i$.\n- For all $i$ and $j$, $P^{j+1}_i$ and $Q^{j+1}_i$ are the circumcenters of $PP^j_iP^j_{i+1}$ and $QQ^j_iQ^{j}_{i+1}$, respectively.\n\nLet $\\mathcal{P}$ and $\\mathcal{Q}$ be the polygons $P^{2025}_1P^{2025}_2\\dotsm P^{2025}_{2025}$ and $Q^{2025}_1Q^{2025}_2\\dotsm Q^{2025}_{2025}$, respectively.\n\n(a) Prove that $\\mathcal{P}$ and $\\mathcal{Q}$ are cyclic.\n\n(b) Let $O_P$ and $O_Q$ be the circumcenters of $\\mathcal{P}$ and $\\mathcal{Q}$, respectively. Assuming that $O_P\\neq O_Q$, show that $O_PO_Q$ is parallel to $PQ$.\n"
@title "USA TST 2025 P3 · Circumcentres as a product of rotations and scales"
@layer one [visible=false]
@layer factors [visible=false]
@layer reflection [visible=false]
@layer orbit [visible=false]
@layer rowP [visible=false]
@layer rowQ [visible=false]
@layer sides [visible=false]
@layer goal [visible=false]
@view step_1 [layers=main,-one,-factors,-reflection,-orbit,-rowP,-rowQ,-sides,-goal] [ask="Work counterclockwise with P as complex origin. If u is the circumcentre of 0,z,w, why is Re(u/z) = Re(u/w) = 1/2?"] [note="Equidistance gives |u|² = |u−z|² and hence 2 Re(u times the conjugate of z) = |z|². Dividing gives the first equality and w works identically. Conversely those two real parts characterize the centre. Write zᵢ for Aᵢ relative to P and uᵢ for the first new centre, joining 0,zᵢ,zᵢ₊₁."]
@view step_2 [layers=main,one,-factors,-reflection,-orbit,-rowP,-rowQ,-sides,-goal] [ask="Put rᵢ = uᵢ/zᵢ and sᵢ = uᵢ/zᵢ₊₁. Why is the next centre uᵢuᵢ₊₁/zᵢ₊₁?"] [note="Divide the candidate by uᵢ and by uᵢ₊₁. The results are rᵢ₊₁ and sᵢ, both with real part 1/2. So we have the two required perpendicular bisectors. This suggests building each row by multiplying by one more shifted factor. U illustrates uᵢ for a side near A₁₅₂₀."]
@view step_3 [layers=main,one,factors,-reflection,-orbit,-rowP,-rowQ,-sides,-goal] [ask="Can you verify that row j at i is zᵢ times j−1 successive factors starting at rᵢ? What happens for j = n = 2025?"] [note="The empty product gives the first row. Dividing the proposed row j+1 by the two adjacent entries of row j gives rᵢ₊ⱼ₋₁ and zᵢrᵢ/zᵢ₊₁ = sᵢ. Their real parts again determine the circumcentre. The recurrence uses the triangles specified in the question. In row n every factor except rᵢ₋₁ occurs, so the answer is Rzᵢ/rᵢ₋₁, with R the product of all n factors."]
@view step_4 [layers=main,-one,-factors,reflection,-orbit,-rowP,-rowQ,-sides,-goal] [ask="The factor zᵢ/rᵢ₋₁ equals zw/u for z = zᵢ₋₁, w = zᵢ and their centre u. Why is this the reflection of P across that side?"] [note="Write z* for the conjugate of z. The reflection of 0 in the line zw is h = (wz* − zw*)/(z* − w*), by translating to z, conjugating along the direction w−z and translating back. Subtracting the equations u z* + u* z = zz* and u w* + u* w = ww* after multiplying by w and z gives u(wz* − zw*) = zw(z* − w*). Thus h = zw/u. The figure shows one such reflection H."]
@view step_5 [layers=main,-one,-factors,reflection,orbit,-rowP,-rowQ,-sides,-goal] [ask="Why do the reflections of P in successive sides all have the same distance from Q?"] [note="At Aᵢ the two reflected points are mirror images across AᵢQ. Indeed if the side rays have directions a,b and the direction to P is p, the reflected rays have directions 2a−p and 2b−p. Their average is a+b−p, the direction to Q by the hypothesis. Both lengths from Aᵢ equal AᵢP. Thus their distances to Q agree around the polygon."]
@view step_6 [layers=main,-one,-factors,-reflection,-orbit,rowP,-rowQ,-sides,-goal] [ask="Multiplication by R sends that circle to the blue polygon’s circle. Where are its centre and the analogous centre for Q?"] [note="Returning to absolute positions, O_P = P + R(Q−P). Exchanging the two foci gives cyclicity for the other polygon too, with O_Q = Q + S(P−Q), where S is the analogous product based at Q. Hence O_Q − O_P = (1−R−S)(Q−P). We need a real multiplier."]
@view step_7 [layers=main,-one,-factors,-reflection,-orbit,rowP,rowQ,sides,-goal] [ask="At Aᵢ let θ be the angle from the incoming side ray to P. How does its cotangent compare the two focus products?"] [note="Relative to P, rᵢ₋₁ = (1 + i cot θ)/2. Normalize the first chord endpoints to 0 and 1. For opposite vertex x+iy with y positive, equidistance gives the centre 1/2 + i(x²+y²−x)/(2y). The cotangent at that vertex is (x²+y²−x)/y. At Q use sᵢ based on the outgoing side, giving (1 − i cot θ)/2 by the equal angle and reversed chord endpoint. These factors are conjugates. Here i in the formulas denotes the imaginary unit."]
@view step_8 [layers=main,-one,-factors,-reflection,-orbit,rowP,rowQ,-sides,goal] [ask="The s-factors for Q are conjugates of the shifted r-factors for P. Why does this finish the parallelism?"] [note="The product of s-factors at Q is S since the denominators only change by a cyclic shift. Thus S is the conjugate of R and 1 − R − S is real. It is nonzero precisely when the two centres differ, as assumed. Therefore their joining line is parallel to PQ. The same product argument uses the row number n, independently of the size of the polygon."]
# Two sequences of circumcenters in a 2025-gon
# Source: https://web.evanchen.cc/exams/IMO-2025-TST.pdf

# Each section traces 27 consecutive edges, then returns over those edges.
# Drag P or Q to rotate or resize the three 2025-gons.
# The scale and angle combine 2024 circumcenter steps for this shape.
command section(P: point, Q: point, i: number)
  O = midpoint(P, Q)
  e = 1/sqrt(1-0.33362*0.33362)
  U = divide(O, Q, e)
  V = divide(O, rotate(Q, O, 90), 0.33362*e)
  d = 180/2025
  k = 0.088*cos(d)
  l = 0.088*sin(d)
  t = (i-2)*360/2025
  w = t+k*cos(t)
  E = homothety(translate(divide(O, U, cos(w)), O, divide(O, V, sin(w))), O, 1/cos(d-l*sin(t)))
  repeat 28
    t = t+360/2025
    w = t+k*cos(t)
    A = homothety(translate(divide(O, U, cos(w)), O, divide(O, V, sin(w))), O, 1/cos(d-l*sin(t)))
    B = spiral(A, P, circumcenter(P, A, E), P, E)
    C = spiral(A, Q, circumcenter(Q, A, E), Q, E)
    E = A
  end
  r = 0.27204358493061364
  s = 54.03429930531437
  result boundary = polygon(A_1, A_2, A_3, A_4, A_5, A_6, A_7, A_8, A_9, A_10, A_11, A_12, A_13, A_14, A_15, A_16, A_17, A_18, A_19, A_20, A_21, A_22, A_23, A_24, A_25, A_26, A_27, A_28, A_27, A_26, A_25, A_24, A_23, A_22, A_21, A_20, A_19, A_18, A_17, A_16, A_15, A_14, A_13, A_12, A_11, A_10, A_9, A_8, A_7, A_6, A_5, A_4, A_3, A_2)
  result edgep = rotate(homothety(polygon(B_1, B_2, B_3, B_4, B_5, B_6, B_7, B_8, B_9, B_10, B_11, B_12, B_13, B_14, B_15, B_16, B_17, B_18, B_19, B_20, B_21, B_22, B_23, B_24, B_25, B_26, B_27, B_28, B_27, B_26, B_25, B_24, B_23, B_22, B_21, B_20, B_19, B_18, B_17, B_16, B_15, B_14, B_13, B_12, B_11, B_10, B_9, B_8, B_7, B_6, B_5, B_4, B_3, B_2), P, r), P, s) [color=blue]
  result edgeq = rotate(homothety(polygon(C_1, C_2, C_3, C_4, C_5, C_6, C_7, C_8, C_9, C_10, C_11, C_12, C_13, C_14, C_15, C_16, C_17, C_18, C_19, C_20, C_21, C_22, C_23, C_24, C_25, C_26, C_27, C_28, C_27, C_26, C_25, C_24, C_23, C_22, C_21, C_20, C_19, C_18, C_17, C_16, C_15, C_14, C_13, C_12, C_11, C_10, C_9, C_8, C_7, C_6, C_5, C_4, C_3, C_2), Q, r), Q, -s) [color=teal]
end
P = (-4, 0) [label_angle=215, label_dist=6]
Q = (4, 0) [label_angle=325, label_dist=6]
a_1 = section.boundary(P, Q, 1)
b_1 = section.edgep(P, Q, 1) [color=blue, layers=rowP]
c_1 = section.edgeq(P, Q, 1) [color=teal, layers=rowQ]
a_2 = section.boundary(P, Q, 28)
b_2 = section.edgep(P, Q, 28) [color=blue, layers=rowP]
c_2 = section.edgeq(P, Q, 28) [color=teal, layers=rowQ]
a_3 = section.boundary(P, Q, 55)
b_3 = section.edgep(P, Q, 55) [color=blue, layers=rowP]
c_3 = section.edgeq(P, Q, 55) [color=teal, layers=rowQ]
a_4 = section.boundary(P, Q, 82)
b_4 = section.edgep(P, Q, 82) [color=blue, layers=rowP]
c_4 = section.edgeq(P, Q, 82) [color=teal, layers=rowQ]
a_5 = section.boundary(P, Q, 109)
b_5 = section.edgep(P, Q, 109) [color=blue, layers=rowP]
c_5 = section.edgeq(P, Q, 109) [color=teal, layers=rowQ]
a_6 = section.boundary(P, Q, 136)
b_6 = section.edgep(P, Q, 136) [color=blue, layers=rowP]
c_6 = section.edgeq(P, Q, 136) [color=teal, layers=rowQ]
a_7 = section.boundary(P, Q, 163)
b_7 = section.edgep(P, Q, 163) [color=blue, layers=rowP]
c_7 = section.edgeq(P, Q, 163) [color=teal, layers=rowQ]
a_8 = section.boundary(P, Q, 190)
b_8 = section.edgep(P, Q, 190) [color=blue, layers=rowP]
c_8 = section.edgeq(P, Q, 190) [color=teal, layers=rowQ]
a_9 = section.boundary(P, Q, 217)
b_9 = section.edgep(P, Q, 217) [color=blue, layers=rowP]
c_9 = section.edgeq(P, Q, 217) [color=teal, layers=rowQ]
a_10 = section.boundary(P, Q, 244)
b_10 = section.edgep(P, Q, 244) [color=blue, layers=rowP]
c_10 = section.edgeq(P, Q, 244) [color=teal, layers=rowQ]
a_11 = section.boundary(P, Q, 271)
b_11 = section.edgep(P, Q, 271) [color=blue, layers=rowP]
c_11 = section.edgeq(P, Q, 271) [color=teal, layers=rowQ]
a_12 = section.boundary(P, Q, 298)
b_12 = section.edgep(P, Q, 298) [color=blue, layers=rowP]
c_12 = section.edgeq(P, Q, 298) [color=teal, layers=rowQ]
a_13 = section.boundary(P, Q, 325)
b_13 = section.edgep(P, Q, 325) [color=blue, layers=rowP]
c_13 = section.edgeq(P, Q, 325) [color=teal, layers=rowQ]
a_14 = section.boundary(P, Q, 352)
b_14 = section.edgep(P, Q, 352) [color=blue, layers=rowP]
c_14 = section.edgeq(P, Q, 352) [color=teal, layers=rowQ]
a_15 = section.boundary(P, Q, 379)
b_15 = section.edgep(P, Q, 379) [color=blue, layers=rowP]
c_15 = section.edgeq(P, Q, 379) [color=teal, layers=rowQ]
a_16 = section.boundary(P, Q, 406)
b_16 = section.edgep(P, Q, 406) [color=blue, layers=rowP]
c_16 = section.edgeq(P, Q, 406) [color=teal, layers=rowQ]
a_17 = section.boundary(P, Q, 433)
b_17 = section.edgep(P, Q, 433) [color=blue, layers=rowP]
c_17 = section.edgeq(P, Q, 433) [color=teal, layers=rowQ]
a_18 = section.boundary(P, Q, 460)
b_18 = section.edgep(P, Q, 460) [color=blue, layers=rowP]
c_18 = section.edgeq(P, Q, 460) [color=teal, layers=rowQ]
a_19 = section.boundary(P, Q, 487)
b_19 = section.edgep(P, Q, 487) [color=blue, layers=rowP]
c_19 = section.edgeq(P, Q, 487) [color=teal, layers=rowQ]
a_20 = section.boundary(P, Q, 514)
b_20 = section.edgep(P, Q, 514) [color=blue, layers=rowP]
c_20 = section.edgeq(P, Q, 514) [color=teal, layers=rowQ]
a_21 = section.boundary(P, Q, 541)
b_21 = section.edgep(P, Q, 541) [color=blue, layers=rowP]
c_21 = section.edgeq(P, Q, 541) [color=teal, layers=rowQ]
a_22 = section.boundary(P, Q, 568)
b_22 = section.edgep(P, Q, 568) [color=blue, layers=rowP]
c_22 = section.edgeq(P, Q, 568) [color=teal, layers=rowQ]
a_23 = section.boundary(P, Q, 595)
b_23 = section.edgep(P, Q, 595) [color=blue, layers=rowP]
c_23 = section.edgeq(P, Q, 595) [color=teal, layers=rowQ]
a_24 = section.boundary(P, Q, 622)
b_24 = section.edgep(P, Q, 622) [color=blue, layers=rowP]
c_24 = section.edgeq(P, Q, 622) [color=teal, layers=rowQ]
a_25 = section.boundary(P, Q, 649)
b_25 = section.edgep(P, Q, 649) [color=blue, layers=rowP]
c_25 = section.edgeq(P, Q, 649) [color=teal, layers=rowQ]
a_26 = section.boundary(P, Q, 676)
b_26 = section.edgep(P, Q, 676) [color=blue, layers=rowP]
c_26 = section.edgeq(P, Q, 676) [color=teal, layers=rowQ]
a_27 = section.boundary(P, Q, 703)
b_27 = section.edgep(P, Q, 703) [color=blue, layers=rowP]
c_27 = section.edgeq(P, Q, 703) [color=teal, layers=rowQ]
a_28 = section.boundary(P, Q, 730)
b_28 = section.edgep(P, Q, 730) [color=blue, layers=rowP]
c_28 = section.edgeq(P, Q, 730) [color=teal, layers=rowQ]
a_29 = section.boundary(P, Q, 757)
b_29 = section.edgep(P, Q, 757) [color=blue, layers=rowP]
c_29 = section.edgeq(P, Q, 757) [color=teal, layers=rowQ]
a_30 = section.boundary(P, Q, 784)
b_30 = section.edgep(P, Q, 784) [color=blue, layers=rowP]
c_30 = section.edgeq(P, Q, 784) [color=teal, layers=rowQ]
a_31 = section.boundary(P, Q, 811)
b_31 = section.edgep(P, Q, 811) [color=blue, layers=rowP]
c_31 = section.edgeq(P, Q, 811) [color=teal, layers=rowQ]
a_32 = section.boundary(P, Q, 838)
b_32 = section.edgep(P, Q, 838) [color=blue, layers=rowP]
c_32 = section.edgeq(P, Q, 838) [color=teal, layers=rowQ]
a_33 = section.boundary(P, Q, 865)
b_33 = section.edgep(P, Q, 865) [color=blue, layers=rowP]
c_33 = section.edgeq(P, Q, 865) [color=teal, layers=rowQ]
a_34 = section.boundary(P, Q, 892)
b_34 = section.edgep(P, Q, 892) [color=blue, layers=rowP]
c_34 = section.edgeq(P, Q, 892) [color=teal, layers=rowQ]
a_35 = section.boundary(P, Q, 919)
b_35 = section.edgep(P, Q, 919) [color=blue, layers=rowP]
c_35 = section.edgeq(P, Q, 919) [color=teal, layers=rowQ]
a_36 = section.boundary(P, Q, 946)
b_36 = section.edgep(P, Q, 946) [color=blue, layers=rowP]
c_36 = section.edgeq(P, Q, 946) [color=teal, layers=rowQ]
a_37 = section.boundary(P, Q, 973)
b_37 = section.edgep(P, Q, 973) [color=blue, layers=rowP]
c_37 = section.edgeq(P, Q, 973) [color=teal, layers=rowQ]
a_38 = section.boundary(P, Q, 1000)
b_38 = section.edgep(P, Q, 1000) [color=blue, layers=rowP]
c_38 = section.edgeq(P, Q, 1000) [color=teal, layers=rowQ]
a_39 = section.boundary(P, Q, 1027)
b_39 = section.edgep(P, Q, 1027) [color=blue, layers=rowP]
c_39 = section.edgeq(P, Q, 1027) [color=teal, layers=rowQ]
a_40 = section.boundary(P, Q, 1054)
b_40 = section.edgep(P, Q, 1054) [color=blue, layers=rowP]
c_40 = section.edgeq(P, Q, 1054) [color=teal, layers=rowQ]
a_41 = section.boundary(P, Q, 1081)
b_41 = section.edgep(P, Q, 1081) [color=blue, layers=rowP]
c_41 = section.edgeq(P, Q, 1081) [color=teal, layers=rowQ]
a_42 = section.boundary(P, Q, 1108)
b_42 = section.edgep(P, Q, 1108) [color=blue, layers=rowP]
c_42 = section.edgeq(P, Q, 1108) [color=teal, layers=rowQ]
a_43 = section.boundary(P, Q, 1135)
b_43 = section.edgep(P, Q, 1135) [color=blue, layers=rowP]
c_43 = section.edgeq(P, Q, 1135) [color=teal, layers=rowQ]
a_44 = section.boundary(P, Q, 1162)
b_44 = section.edgep(P, Q, 1162) [color=blue, layers=rowP]
c_44 = section.edgeq(P, Q, 1162) [color=teal, layers=rowQ]
a_45 = section.boundary(P, Q, 1189)
b_45 = section.edgep(P, Q, 1189) [color=blue, layers=rowP]
c_45 = section.edgeq(P, Q, 1189) [color=teal, layers=rowQ]
a_46 = section.boundary(P, Q, 1216)
b_46 = section.edgep(P, Q, 1216) [color=blue, layers=rowP]
c_46 = section.edgeq(P, Q, 1216) [color=teal, layers=rowQ]
a_47 = section.boundary(P, Q, 1243)
b_47 = section.edgep(P, Q, 1243) [color=blue, layers=rowP]
c_47 = section.edgeq(P, Q, 1243) [color=teal, layers=rowQ]
a_48 = section.boundary(P, Q, 1270)
b_48 = section.edgep(P, Q, 1270) [color=blue, layers=rowP]
c_48 = section.edgeq(P, Q, 1270) [color=teal, layers=rowQ]
a_49 = section.boundary(P, Q, 1297)
b_49 = section.edgep(P, Q, 1297) [color=blue, layers=rowP]
c_49 = section.edgeq(P, Q, 1297) [color=teal, layers=rowQ]
a_50 = section.boundary(P, Q, 1324)
b_50 = section.edgep(P, Q, 1324) [color=blue, layers=rowP]
c_50 = section.edgeq(P, Q, 1324) [color=teal, layers=rowQ]
a_51 = section.boundary(P, Q, 1351)
b_51 = section.edgep(P, Q, 1351) [color=blue, layers=rowP]
c_51 = section.edgeq(P, Q, 1351) [color=teal, layers=rowQ]
a_52 = section.boundary(P, Q, 1378)
b_52 = section.edgep(P, Q, 1378) [color=blue, layers=rowP]
c_52 = section.edgeq(P, Q, 1378) [color=teal, layers=rowQ]
a_53 = section.boundary(P, Q, 1405)
b_53 = section.edgep(P, Q, 1405) [color=blue, layers=rowP]
c_53 = section.edgeq(P, Q, 1405) [color=teal, layers=rowQ]
a_54 = section.boundary(P, Q, 1432)
b_54 = section.edgep(P, Q, 1432) [color=blue, layers=rowP]
c_54 = section.edgeq(P, Q, 1432) [color=teal, layers=rowQ]
a_55 = section.boundary(P, Q, 1459)
b_55 = section.edgep(P, Q, 1459) [color=blue, layers=rowP]
c_55 = section.edgeq(P, Q, 1459) [color=teal, layers=rowQ]
a_56 = section.boundary(P, Q, 1486)
b_56 = section.edgep(P, Q, 1486) [color=blue, layers=rowP]
c_56 = section.edgeq(P, Q, 1486) [color=teal, layers=rowQ]
a_57 = section.boundary(P, Q, 1513)
b_57 = section.edgep(P, Q, 1513) [color=blue, layers=rowP]
c_57 = section.edgeq(P, Q, 1513) [color=teal, layers=rowQ]
a_58 = section.boundary(P, Q, 1540)
b_58 = section.edgep(P, Q, 1540) [color=blue, layers=rowP]
c_58 = section.edgeq(P, Q, 1540) [color=teal, layers=rowQ]
a_59 = section.boundary(P, Q, 1567)
b_59 = section.edgep(P, Q, 1567) [color=blue, layers=rowP]
c_59 = section.edgeq(P, Q, 1567) [color=teal, layers=rowQ]
a_60 = section.boundary(P, Q, 1594)
b_60 = section.edgep(P, Q, 1594) [color=blue, layers=rowP]
c_60 = section.edgeq(P, Q, 1594) [color=teal, layers=rowQ]
a_61 = section.boundary(P, Q, 1621)
b_61 = section.edgep(P, Q, 1621) [color=blue, layers=rowP]
c_61 = section.edgeq(P, Q, 1621) [color=teal, layers=rowQ]
a_62 = section.boundary(P, Q, 1648)
b_62 = section.edgep(P, Q, 1648) [color=blue, layers=rowP]
c_62 = section.edgeq(P, Q, 1648) [color=teal, layers=rowQ]
a_63 = section.boundary(P, Q, 1675)
b_63 = section.edgep(P, Q, 1675) [color=blue, layers=rowP]
c_63 = section.edgeq(P, Q, 1675) [color=teal, layers=rowQ]
a_64 = section.boundary(P, Q, 1702)
b_64 = section.edgep(P, Q, 1702) [color=blue, layers=rowP]
c_64 = section.edgeq(P, Q, 1702) [color=teal, layers=rowQ]
a_65 = section.boundary(P, Q, 1729)
b_65 = section.edgep(P, Q, 1729) [color=blue, layers=rowP]
c_65 = section.edgeq(P, Q, 1729) [color=teal, layers=rowQ]
a_66 = section.boundary(P, Q, 1756)
b_66 = section.edgep(P, Q, 1756) [color=blue, layers=rowP]
c_66 = section.edgeq(P, Q, 1756) [color=teal, layers=rowQ]
a_67 = section.boundary(P, Q, 1783)
b_67 = section.edgep(P, Q, 1783) [color=blue, layers=rowP]
c_67 = section.edgeq(P, Q, 1783) [color=teal, layers=rowQ]
a_68 = section.boundary(P, Q, 1810)
b_68 = section.edgep(P, Q, 1810) [color=blue, layers=rowP]
c_68 = section.edgeq(P, Q, 1810) [color=teal, layers=rowQ]
a_69 = section.boundary(P, Q, 1837)
b_69 = section.edgep(P, Q, 1837) [color=blue, layers=rowP]
c_69 = section.edgeq(P, Q, 1837) [color=teal, layers=rowQ]
a_70 = section.boundary(P, Q, 1864)
b_70 = section.edgep(P, Q, 1864) [color=blue, layers=rowP]
c_70 = section.edgeq(P, Q, 1864) [color=teal, layers=rowQ]
a_71 = section.boundary(P, Q, 1891)
b_71 = section.edgep(P, Q, 1891) [color=blue, layers=rowP]
c_71 = section.edgeq(P, Q, 1891) [color=teal, layers=rowQ]
a_72 = section.boundary(P, Q, 1918)
b_72 = section.edgep(P, Q, 1918) [color=blue, layers=rowP]
c_72 = section.edgeq(P, Q, 1918) [color=teal, layers=rowQ]
a_73 = section.boundary(P, Q, 1945)
b_73 = section.edgep(P, Q, 1945) [color=blue, layers=rowP]
c_73 = section.edgeq(P, Q, 1945) [color=teal, layers=rowQ]
a_74 = section.boundary(P, Q, 1972)
b_74 = section.edgep(P, Q, 1972) [color=blue, layers=rowP]
c_74 = section.edgeq(P, Q, 1972) [color=teal, layers=rowQ]
a_75 = section.boundary(P, Q, 1999)
b_75 = section.edgep(P, Q, 1999) [color=blue, layers=rowP]
c_75 = section.edgeq(P, Q, 1999) [color=teal, layers=rowQ]

A_507 = section.A_1(P, Q, 507) [label_angle=90, label_dist=6]
A_1520 = section.A_1(P, Q, 1520) [label_angle=270, label_dist=6]
r = 0.27204358493061364
s = 54.03429930531437
X = rotate(homothety(section.B_1(P, Q, 1), P, r), P, s) [hidden]
Y = rotate(homothety(section.B_1(P, Q, 507), P, r), P, s) [hidden]
Z = rotate(homothety(section.B_1(P, Q, 1520), P, r), P, s) [hidden]
O_P = circumcenter(X, Y, Z) [label_angle=140, label_dist=6, layers=rowP]
I = rotate(homothety(section.C_1(P, Q, 1013), Q, r), Q, -s) [hidden]
J = rotate(homothety(section.C_1(P, Q, 507), Q, r), Q, -s) [hidden]
K = rotate(homothety(section.C_1(P, Q, 1520), Q, r), Q, -s) [hidden]
O_Q = circumcenter(I, J, K) [label_angle=40, label_dist=6, layers=rowQ]
pq = segment(P, Q) [color=purple]
oo = segment(O_P, O_Q) [color=purple, layers=goal]
m = segment(A_1520, P) [color=gray, dash=dashed, layers=one]
n = segment(A_1520, Q) [color=gray, dash=dashed, layers=one]

L = section.A_1(P, Q, 1521) [hidden]
B = section.A_1(P, Q, 1519) [hidden]

U = circumcenter(P, A_1520, L) [color=orange, layers=one]
side = line(A_1520, L) [color=gray, dash=dashed, layers=one]
r_PU = segment(P, U) [color=orange, layers=one]
r_UA_1520 = segment(U, A_1520) [color=orange, layers=one]

f_PA_507 = segment(P, A_507) [color=purple, layers=factors]
f_QA_507 = segment(Q, A_507) [color=purple, layers=factors]

H = reflect(P, line(B, A_1520)) [color=orange, layers=reflection]
edge = line(B, A_1520) [color=gray, dash=dashed, layers=reflection]
ref_PH = segment(P, H) [color=orange, layers=reflection]
ref_QH = segment(Q, H) [color=orange, layers=reflection]

fixed = circle(Q, H) [color=teal, layers=orbit]

first = circle(O_P, X) [color=blue, dash=dashed, layers=rowP]

second = circle(O_Q, I) [color=teal, dash=dashed, layers=rowQ]

ang_PA_1520 = segment(P, A_1520) [color=orange, layers=sides]
ang_QA_1520 = segment(Q, A_1520) [color=orange, layers=sides]
