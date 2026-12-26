@version 2
@writeup "## IGO 2025 Advanced P5\n\nThe incircle of triangle $ABC$ touches the sides $AC,AB$ at points $E,F$ respectively. Circle $\\omega_{1}$ is tangent to the segments $BE,CE$ and it also touches the circumcircle of triangle $ABC$. Circle $\\omega_{2}$ is tangent to the segments $CF,BF$ and it also touches the circumcircle of triangle $ABC$. Prove that the exsimilicenter of two circles $\\omega_{1}, \\omega_{2}$ lies on the radical axis of the incircle and circumcircle of triangle $ABC$. (The exsimilicenter of two circles is the intersection point of their external common tangents.)\n"
@title "IGO 2025 Advanced P5 · An affine test for the external center"
@layer centers [visible=false]
@layer radius [visible=false]
@layer contacts [visible=false]
@layer bisector [visible=false]
@layer sides [visible=false]
@layer lines [visible=false]
@layer result [visible=false]
@view start [layers=main,-centers,-radius,-contacts,-bisector,-sides,-lines,-result] [ask="Let P,Q be the centers of ω₁,ω₂, with radii z,t. If Δ is the circumcircle power minus incircle power, why seek Δ(P)/z = Δ(Q)/t?"] [note="An external dilation center divides the line of centers externally in ratio z to t. Thus X = (tP−zQ)/(t−z) for a finite intersection. The difference Δ of two circle powers is affine, since the quadratic terms cancel. Our proposed equality gives Δ(X) = 0. We need a common expression for the ratios."]
@view first [layers=main,centers,radius,-contacts,-bisector,-sides,-lines,-result] [ask="Write I,r for the incenter and inradius, O,R for the circumcenter and circumradius. Why is OP = R−z?"] [note="The touchpoints on BE and CE are in the disk of the circumcircle, and chord tangency excludes the endpoints B,C as common contacts with that circle. Thus tangency to the circumcircle is internal. The center P lies on the internal bisector at E since the contacts are on both segments."]
@view frame [layers=main,centers,-radius,contacts,-bisector,-sides,-lines,-result] [ask="Choose E = (0,0), A = (−a,0), C = (c,0), I = (0,r), P = (u,z). Why would u² = rz solve the problem?"] [note="We have Δ(P) = (R−z)²−R²−[u²+(z−r)²−r²] = −u²−2(R−r)z. If u² = rz, the ratio is r−2R, independent of the side used. That suggests studying a single angle and one tangent circle."]
@view angle [layers=main,-centers,-radius,contacts,bisector,-sides,-lines,-result] [ask="Put p = tan(∠BEC/2). Then z = pu. What equation for p comes from the two tangents AB and CB to the incircle?"] [note="For B = (x,y), the line AB has x+a = y cot A and CB has c−x = y cot C. The contact lengths give tan(A/2) = r/a and tan(C/2) = r/c. Hence cot A = (a²−r²)/(2ar), and similarly for C. Eliminating y gives 2x/y = r(a−c)/(ac). Since x/y = cot∠BEC, we obtain ac(1−p²) = r(a−c)p."]
@view center [layers=main,centers,-radius,-contacts,-bisector,sides,-lines,-result] [ask="Write O = ((c−a)/2,w). Use Euler’s formula OI² = R²−2Rr. Why does this determine 2(R−w)?"] [note="The circumcircle power of E is −ac, so OE²−R² = −ac. Replacing E by I changes this power by r²−2wr. Euler’s formula now gives 2(R−w) = (ac−r²)/r. This combination will appear when we expand OP = R−z."]
@view root [layers=main,centers,radius,contacts,-bisector,-sides,-lines,-result] [ask="Expanding gives u²+(a−c)u+2(R−w)pu−ac = 0. Why is u = rp its only positive solution?"] [note="Substitute rp. The left side is r²p² + ac(1−p²) + (ac−r²)p²−ac = 0. The product of roots is −ac, so only one is positive. The contact on EC gives u > 0, hence u = rp and u² = rz."]
@view finish [layers=main,centers,-radius,-contacts,-bisector,-sides,lines,result] [ask="So Δ(P)/z = r−2R. Why do we not need a separate calculation at F?"] [note="Exchange B with C and E with F, choosing coordinates along AB this time. Exactly the same computation yields Δ(Q)/t = r−2R. Therefore Δ(X) = 0 and the external center belongs to the radical axis."]
@view check [layers=main,centers,-radius,contacts,-bisector,-sides,lines,result] [ask="How would equal radii appear in the affine argument?"] [note="If z = t and the centers are distinct, the external tangents are parallel. Then Δ(P) = Δ(Q), so PQ is parallel to the radical axis. This is the limiting direction in place of a finite external center."]
# Common external tangents and a radical axis

A = (-1.5, 6)
B = (-4, 0)
C = (4, 0)
abc = polygon(A, B, C)
u = incircle(A, B, C) [color=gray]
v = circumcircle(A, B, C) [color=gray]
O = center(v) [hidden]
R = radius(v)
E = foot(center(u), A, C)
F = foot(center(u), A, B)
be = segment(B, E) [color=blue]
cf = segment(C, F) [color=teal]

# Scale each smaller triangle's incircle about E or F up to internal tangency with v.
J = incenter(B, E, C) [hidden]
r_1 = dist(J, line(B, E))
d_1 = dist(E, J)
a_1 = d_1 * d_1 - r_1 * r_1
b_1 = d_1 * dist(E, O) * cos(angle(O, E, J)) - R * r_1
k_1 = (b_1 + sqrt(b_1 * b_1 + a_1 * dist(E, A) * dist(E, C))) / a_1
ω_1 = circle(divide(E, J, k_1), k_1 * r_1) [color=blue, label="ω_1"]

K = incenter(C, F, B) [hidden]
r_2 = dist(K, line(C, F))
d_2 = dist(F, K)
a_2 = d_2 * d_2 - r_2 * r_2
b_2 = d_2 * dist(F, O) * cos(angle(O, F, K)) - R * r_2
k_2 = (b_2 + sqrt(b_2 * b_2 + a_2 * dist(F, A) * dist(F, B))) / a_2
ω_2 = circle(divide(F, K, k_2), k_2 * r_2) [color=teal, label="ω_2", label_angle=255, label_dist=7]

t_1 = tangent(ω_1, ω_2, along(-), orient(+)) [color=gray, dash=dashed]
t_2 = tangent(ω_1, ω_2, along(-), orient(-)) [color=gray, dash=dashed]
X = exsimilicenter(ω_1, ω_2) [color=purple]
h = radical_axis(u, v) [color=purple, layers=result]

P = center(ω_1) [color=blue, layers=centers]
Q = center(ω_2) [color=teal, layers=centers]
I = center(u) [layers=centers]
O_1 = center(v) [label="O", layers=centers]

op = segment(O, center(ω_1)) [color=blue, layers=radius]
rad = segment(O, B) [color=gray, dash=dashed, layers=radius]

p1 = segment(center(ω_1), foot(center(ω_1), A, C)) [color=blue, layers=contacts]
pe = segment(center(ω_1), E) [color=blue, layers=contacts]
ie = segment(center(u), E) [color=orange, layers=contacts]
eu = segment(E, foot(center(ω_1), A, C)) [color=purple, width=3, layers=contacts]

q1 = segment(center(ω_1), foot(center(ω_1), B, E)) [color=blue, layers=bisector]
ba = segment(B, A) [color=orange, width=2, layers=bisector]
bc = segment(B, C) [color=orange, width=2, layers=bisector]

oi = segment(O, I) [color=purple, layers=sides]
oe = segment(O, E) [color=orange, layers=sides]
ie2 = segment(I, E) [color=orange, layers=sides]

xp = line(X, P) [color=orange, dash=dashed, layers=lines]
