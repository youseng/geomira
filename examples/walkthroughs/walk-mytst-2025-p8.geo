@version 2
@writeup "## Malaysian IMO TST 2025 P8\n\nLet $ABC$ be an equilateral triangle, and $P$ is a point on its incircle. Let $\\omega_a$ be the circle tangent to $AB$ passing through $P$ and $A$. Similarly, let $\\omega_b$ be the circle tangent to $BC$ passing through $P$ and $B$, and $\\omega_c$ be the circle tangent to $CA$ passing through $P$ and $C$.\n\nProve that the circles $\\omega_a$, $\\omega_b$, $\\omega_c$ has a common tangent line.\n"
@title "Malaysian IMO TST 2025 P8 · A support line seen from the incenter"
@layer others [visible=true]
@layer center [visible=false]
@layer radial [visible=false]
@layer point [visible=false]
@layer short [visible=false]
@layer allfeet [visible=false]
@view start [layers=main,others,-center,-radial,-point,-short,-allfeet] [ask="Looking at three circles through P, would you search for three new contact points or one normal direction?"] [note="One normal direction and one signed height determine a line. The incircle supplies a distinguished direction IP. Investigate how far each circle reaches in that direction. A common height would produce a common tangent."]
@view direction [layers=main,-others,center,-radial,-point,-short,-allfeet] [ask="Choose the unit vector e from I towards P. How much farther than the projection of a centre does its circle reach?"] [note="Use I as origin, R = IP and e = IP/R in vector notation. A circle with centre O and radius r reaches height e·O + r. For the blue circle, O is Oₐ and r = AOₐ. It suffices to find e·O without computing either angle at P."]
@view normal [layers=main,-others,center,radial,-point,-short,-allfeet] [ask="Which two distances to AB are fixed, and how do they help expand IOₐ²?"] [note="Let n be the unit outward normal to AB. The side line has equation n·z = R. Since ωₐ is tangent at A and passes through P inside that half-plane, Oₐ = A − rn. Both n·A and the distance from I to AB equal R. Also IA = 2R because ABC is equilateral."]
@view power [layers=main,-others,center,radial,point,-short,-allfeet] [ask="We have IOₐ² = 4R² − 2Rr + r². Which other equation contains both IOₐ² and r²?"] [note="The circle passes through P, so r² = |Re − Oₐ|² = R² − 2R e·Oₐ + IOₐ². The two r² terms cancel upon substitution. Ask for the support height before writing down the line."]
@view height [layers=main,-others,center,-radial,-point,short,-allfeet] [ask="Why does the farthest point in direction IP always have height 5R/2?"] [note="Rearranging gives e·Oₐ + r = 5R/2. Let T lie on the ray IP at distance 5R/2 from I. The line through T perpendicular to IP is at distance r from Oₐ. It touches ωₐ at the foot from Oₐ."]
@view finish [layers=main,others,center,-radial,-point,short,allfeet] [ask="What part of this argument changes for B and C? When would the problem fail to define a circle?"] [note="Nothing changes in the two identities. Each chosen vertex has distance 2R from I and lies on a tangent to the incircle. All three support heights therefore agree. The construction presumes P is not a point where the incircle touches a side, since a circle tangent there at the specified vertex cannot also meet that side at P."]
# Three circles through a point of the incircle
# Source: https://artofproblemsolving.com/community/c4305847
# Day 3, March 5, 2025. Proposed by Ivan Chan Kai Chin.

B = (-4, 0)
C = (4, 0)
A = rotate(C, B, 60)
abc = polygon(A, B, C)
ι = incircle(A, B, C) [color=gray]
I = center(ι) [color=orange, layers=center]
P = on(ι, -11) [label_angle=45, label_dist=14]
O_a = intersect(perp(A, line(A, B)), perp_bisector(A, P)) [color=blue, layers=radial]
O_b = intersect(perp(B, line(B, C)), perp_bisector(B, P)) [hidden]
O_c = intersect(perp(C, line(C, A)), perp_bisector(C, P)) [hidden]
ω_a = circle(O_a, A) [color=blue]
ω_b = circle(O_b, B) [color=teal, layers=others]
ω_c = circle(O_c, C) [color=purple, layers=others]
nameA = text(on(ω_a, 106), "ω_a") [color=blue, label_angle=106, label_dist=12]
nameB = text(on(ω_b, 146), "ω_b") [color=teal, label_angle=146, label_dist=10, layers=others]
nameC = text(on(ω_c, -48), "ω_c") [color=purple, label_angle=312, label_dist=10, layers=others]

ip = segment(I, P) [color=orange, width=2, layers=center]

sIA = segment(I, A) [color=orange, layers=radial]
ao = segment(A, O_a) [color=blue, layers=radial]
io = segment(I, O_a) [color=purple, layers=radial]

op = segment(O_a, P) [color=blue, layers=point]

T = homothety(P, I, 5/2) [color=orange, layers=short]
tau = perp(T, line(I, P)) [color=orange, width=2, layers=short]
pt = segment(P, T) [color=orange, dash=dashed, layers=short]
U = foot(O_a, tau) [color=blue, layers=short]

V = foot(O_b, tau) [color=teal, layers=allfeet]
W = foot(O_c, tau) [color=purple, layers=allfeet]

claim U on ω_a
claim V on ω_b
claim W on ω_c
