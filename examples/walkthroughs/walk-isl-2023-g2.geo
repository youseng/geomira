@version 2
@writeup "## ISL 2023 G2\n\nLet $ABC$ be a triangle with $AC>BC$. Let $\\omega$ be the circumcircle of triangle $ABC$ and let $r$ be the radius of $\\omega$. Point $P$ lies on segment $AC$ such that $BC=CP$ and point $S$ is the foot of the perpendicular from $P$ to line $AB$. Let ray $BP$ intersect $\\omega$ again at $D$ and let $Q$ lie on line $SP$ such that $PQ=r$ and $S,P,Q$ lie on the line in that order. Finally, let the line perpendicular to $CQ$ from $A$ intersect the line perpendicular to $DQ$ from $B$ at $E$.\n\nProve that $E$ lies on $\\omega$.\n"
@title "ISL 2023 G2 · Recognising the centre of a second circle"
@layer equal [visible=false]
@layer second [visible=false]
@layer tangent [visible=false]
@view mirror [layers=main,-equal,-second,-tangent] [ask="CP = CB gives equal base angles at B and P. Can you find another isosceles triangle across P?"] [note="The diagonals AC and BD cross at P. Vertical angles give ∠DPA = ∠BPC. This equals ∠CBP since CP = CB, then ∠CBD = ∠CAD = ∠PAD by cyclicity. Thus DA = DP."]
@view radius [layers=main,equal,-second,-tangent] [ask="DA = DP. Compare chord AD of ω with chord PD of the circle Γ through P, C and D. How do their radii compare?"] [note="Equal chords alone would not suffice. Their subtended angles at C coincide too, since rays CP and CA agree. The extended sine rule gives DP/(2 sin ∠DCP) = AD/(2 sin ∠DCA) = r."]
@view tangent [layers=main,-equal,second,-tangent] [ask="Γ has radius r. To test Q as its centre, what must the tangent to Γ at P be parallel to?"] [note="PQ is perpendicular to AB. Use angles between lines modulo 180°. For the tangent t at P, the tangent–chord theorem gives ∠(PC,t) = ∠CDP = ∠CDB = ∠CAB = ∠(PC,AB). Thus t ∥ AB."]
@view centre [layers=main,-equal,second,tangent] [ask="The centre lies on SP and is r from P. Why is Q on the correct side of the tangent?"] [note="C lies beyond P from A, and D beyond P from B. Both lie on the side of the tangent away from AB. The centre belongs to that side too. Since S, P, Q are in order and PQ = r, Q is the centre."]
@view turn [layers=main,-equal,second,-tangent] [ask="Q is the centre of Γ. Rotating CQ and DQ by a right angle gives AE and BE. What is ∠AEB modulo 180°?"] [note="If E coincides with A or B then E already lies on ω. Assume otherwise. The common rotation preserves the directed angle between lines, giving ∠AEB = ∠CQD. The central angle CQD is twice the inscribed angle CPD on Γ, so ∠AEB = 2∠CPD modulo 180°."]
@view double [layers=main,equal,second,-tangent] [ask="We have ∠AEB = 2∠CPD modulo 180°. How does the isosceles triangle ADP turn that double angle into ∠ADB?"] [note="Since DA = DP, the directed angles ∠DAP and ∠APD coincide. Add them to get ∠(AD,PD) = ∠ADB. Also ∠APD = ∠CPD modulo 180° because AP and CP are the same line. Thus ∠AEB = ∠ADB, giving E on ω."]
@view check [layers=main,equal,-second,-tangent] [ask="E lies on ω because ∠AEB = ∠ADB. If PQ had the right length but Q were on the opposite ray, which step would fail?"] [note="The tangent fixes only the line of centres. Its occupied half-plane selects the correct radius vector. Reversing that vector would break the central-angle argument."]
# A radius laid off on a perpendicular

A = (-2, 9)
B = (-4, 0)
C = (4, 0)
abc = polygon(A, B, C)
ω = circumcircle(A, B, C) [color=blue, label="ω"]
P = intersect(segment(A, C), circle(C, B), near(A))
S = foot(P, A, B)
D = intersect(ray(B, P), ω, other(B))
Q = intersect(line(S, P), circle(P, radius(ω)), far_from(S))
s_1 = segment(B, D) [color=teal]
s_2 = segment(S, Q) [color=teal]
s_3 = segment(C, Q) [color=gray]
s_4 = segment(D, Q) [color=gray]
E = intersect(perp(A, line(C, Q)), perp(B, line(D, Q)))
s_5 = segment(A, E) [color=purple]
s_6 = segment(B, E) [color=purple]

ad = segment(A, D) [color=orange, layers=equal]
ma = mark_segment(A, D) [color=orange, layers=equal]
mp = mark_segment(P, D) [color=orange, layers=equal]
mc = mark_segment(C, P, 2) [color=blue, layers=equal]
mb = mark_segment(C, B, 2) [color=blue, layers=equal]

Γ = circumcircle(P, C, D) [color=orange, label="Γ", layers=second]
cd = segment(C, D) [color=orange, layers=second]

t = tangent(P, Γ) [color=purple, dash=dashed, layers=tangent]
sq = mark_right(Q, P, translate(B, A, P)) [color=purple, layers=tangent]
