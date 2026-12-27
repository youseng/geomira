@version 2
@writeup "## China TST 2025 P16\n\nIn a convex quadrilateral $ABCD$, $AB\\perp AD$ and $AD=DC$. Let $E$ be a point on the side $BC$, and $F$ a point on the extension of $DE$ such that $\\angle ABF=\\angle DEC>90^{\\circ}$. Let $O$ be the circumcenter of triangle $CDE$, and let $P$ be the point on the extension of $FO$ such that $FB=FP$. The line $BP$ meets $AC$ at $Q$. Prove that $\\angle AQB=\\angle DPF$.\n"
@title "China TST 2025 P16 · Finding a hidden internal tangency"
@layer legs [visible=false]
@layer radii [visible=false]
@layer touch [visible=false]
@layer centre [visible=false]
@layer target [visible=false]
@view step_1 [layers=main,-legs,-radii,-touch,-centre,-target] [ask="Put AB horizontally to the right with D above it. Set u = ∠FEC and θ the direction of DF from AB. Why is ∠EBF = θ?"] [note="The rays ED and EF are opposite, so u = 180°−∠ABF is acute. Since ∠BEF = 180°−u, the angle EBF is smaller than u. Thus BF has direction +u, as direction −u makes too large an angle with BC in the upper half-plane. F is across BC from D, so BC has direction β > u. Since EF makes angle u below EC, θ = β−u = ∠EBF and 0 < θ < u."]
@view step_2 [layers=main,legs,-radii,-touch,-centre,-target] [ask="The sine rule gives FE sin u = FB sin θ. How does measuring the height of F above AB give a second identity?"] [note="Following BF gives height FB sin u. Going up to D then along DF gives AD + FD sin θ. Therefore FD·FE = FB(FB−AD/sin u). We have built the power of F to the circle CDE."]
@view step_3 [layers=main,legs,radii,-touch,-centre,-target] [ask="Write r = OD. Use AD = DC to express the power FD·FE in terms of FB and r. What does it say about P?"] [note="Since DC = 2r sin ∠DEC = 2r sin u, we get FO²−r² = FB(FB−2r). Thus FO² = (FB−r)². The power is positive, so FB > 2r. Consequently FO = FB−r and P, on FO beyond O, satisfies OP = r. The circle centred at F through B touches CDE internally at P."]
@view step_4 [layers=main,-legs,radii,touch,-centre,-target] [ask="Let α be the direction of AC. Why is the direction of DO equal to 2α−u?"] [note="If DC has direction t, then 0 < θ < t < 90° by convexity and E inside BC. The equal lengths DA and DC give 2α = t+90°. Chord DC subtends angle 180°−u at E, so its minor central angle is 2u. O lies opposite E across DC, giving direction t+90°−u for DO."]
@view step_5 [layers=main,-legs,-radii,touch,centre,-target] [ask="Call the direction of OF λ. Why is θ−90° < λ < θ, and which way does BP point?"] [note="O lies above the oriented line DF because DC is above DF and DO makes angle t−θ+90°−u with DF, between 0° and 90° since t−θ = ∠EDC < u. The projection of O on DF is the midpoint of DE, behind F. Hence the stated bounds on λ. As BP is the difference of equal vectors in directions u and λ with 0 < u−λ < 180°, it has direction 90°+(u+λ)/2."]
@view step_6 [layers=main,-legs,-radii,-touch,centre,target] [ask="Compare the base angle at P in DOP with the difference between the directions of BP and AC. Why do the rays have the right order?"] [note="The central angle DOP is 2α−u−λ, between 0° and 180° by the two bounds relative to θ. Thus ∠DPF = ∠DPO = 90°−α+(u+λ)/2. This is precisely the positive difference between the directions of BP and AC. Both directions lie between 0° and 180° and the steeper ray starts at B to the right of A, so the rays meet forward. Therefore ∠AQB equals that difference."]
@view step_7 [layers=main,-legs,-radii,touch,-centre,target] [ask="Which use of the equal radius condition AD = DC would fail first if these lengths differed?"] [note="The heights still give FD·FE = FB(FB−AD/sin u), but the final factor need no longer be FB−2r. Without that exact factor the square for FO does not force the touch at P. The later angle calculation also used AD = DC to relate AC and DC."]
# Two equal obtuse angles in a convex quadrilateral
# Source: https://pythagoras.eisatopon.gr/p/cnt.2025.6.16
# Day 6, Problem 16.

A = (-1.8, -4)
D = (-1.8, 1) [label_angle=125, label_dist=6]
B = on(ray(A, rotate(D, A, -90)), 0.5)
C = on(circle(D, A), 63)
p = polygon(A, B, C, D)
m = mark_right(B, A, D)
u = mark_segment(A, D)
v = mark_segment(D, C)
E = on(segment(B, C), 0.68) [color=teal]
F = intersect(line(D, E), line(B, rotate(A, B, -angle(D, E, C)))) [color=teal]
df = segment(D, F) [color=teal]
bf = segment(B, F) [color=teal]
O = circumcenter(C, D, E)
ω = circle(O, C) [color=blue]
P = intersect(ray(F, O), circle(F, B), near(O)) [color=purple]
fp = segment(F, P)
dp = segment(D, P) [color=purple]
ac = segment(A, C)
bp = segment(B, P)
Q = intersect(ac, bp) [color=purple, label_angle=45, label_dist=10]

tri_BE = segment(B, E) [color=orange, layers=legs]
tri_EF = segment(E, F) [color=orange, layers=legs]
tri_FB = segment(F, B) [color=orange, layers=legs]
m_EBF = mark_angle(E, B, F) [color=orange, layers=legs]
m_FEC = mark_angle(F, E, C) [color=orange, layers=legs]

rad_OD = segment(O, D) [color=blue, layers=radii]
rad_OC = segment(O, C) [color=blue, layers=radii]
rad_DC = segment(D, C) [color=blue, layers=radii]

large = circle(F, B) [color=orange, layers=touch]
touch_FB = segment(F, B) [color=orange, layers=touch]
touch_FP = segment(F, P) [color=orange, layers=touch]
touch_OP = segment(O, P) [color=orange, layers=touch]

cen_OD = segment(O, D) [color=teal, layers=centre]
cen_OP = segment(O, P) [color=teal, layers=centre]
cen_DP = segment(D, P) [color=teal, layers=centre]
ang_DOP = mark_angle(D, O, P) [color=teal, layers=centre]

goal_AQB = mark_angle(A, Q, B) [color=purple, layers=target]
goal_DPF = mark_angle(D, P, F) [color=purple, layers=target]
