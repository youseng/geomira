@version 2
@writeup "## Malaysian IMO TST 2024 P6\n\nLet $\\omega_1$, $\\omega_2$, $\\omega_3$ are three externally tangent circles, with $\\omega_1$ and $\\omega_2$ tangent at $A$. Choose points $B$ and $C$ on $\\omega_1$ so that lines $AB$ and $AC$ are tangent to $\\omega_3$. Suppose the line $BC$ intersect $\\omega_3$ at two distinct points, and $X$ is the intersection further away to $B$ and $C$ than the other one.\n\nProve that one of the tangent lines of $\\omega_2$ passing through $X$, is also tangent to an excircle of triangle $ABC$.\n"
@title "Malaysian IMO TST 2024 P6 · Reflect the normal to a tangent"
@layer centres [visible=false]
@layer contacts [visible=false]
@layer pointJ [visible=false]
@layer candidate [visible=false]
@layer mirror [visible=false]
@layer direction [visible=false]
@layer result [visible=false]
@view read [layers=main,-centres,-contacts,-pointJ,-candidate,-mirror,-direction,-result] [ask="Use A as origin and O₃=(1,0) as unit point. Write r for the radius of ω₃ and k=1−r². Where do AB and AC touch ω₃?"] [note="At a contact T, AT⊥O₃T. Hence |T|²=Tₓ and |T−O₃|²=r². Subtracting gives Tₓ=k. The two contacts are (k,±r√k), and the tangent lines have unit directions (√k,±r). Their midpoint J=(k,0) suggests a candidate centre."]
@view radii [layers=main,centres,-contacts,-pointJ,-candidate,-mirror,-direction,-result] [ask="Write O₁=a(u,v), O₂=−b(u,v) with u²+v²=1 and v>0. How do the external tangencies to ω₃ determine k?"] [note="Here a,b are the radii. Squaring |O₁−O₃|=a+r and |O₂−O₃|=b+r gives k=2a(r+u)=2b(r−u). Hence |u|<r. We may choose the positive vertical direction towards O₁."]
@view chord [layers=main,centres,contacts,pointJ,-candidate,-mirror,-direction,-result] [ask="Now k=2a(r+u)=2b(r−u). For d=(√k,±r), the second point on ω₁ is Z=2a((u,v)·d)d. What is n·Z for n=(−u,v)?"] [note="Substitution in |Z−O₁|²=a² gives the stated second point. Its product with n is 2a(v²r²−u²k)=2a(r²−u²)=k(r−u), independent of the sign. So BC has unit normal n. As |u|<r, we have vr>|u|√k. Both B and C are above the horizontal axis."]
@view excentre [layers=main,-centres,contacts,pointJ,candidate,-mirror,-direction,-result] [ask="BC has equation n·Z=k(r−u). Why is the midpoint J=(k,0) of the contacts at distance ρ=kr from all three sidelines?"] [note="Subtract n·J=−uk to get distance kr to BC. The line directions (√k,±r) give distance kr from J to each tangent through A. And J is outside angle BAC since B,C lie above the axis. Thus the circle of centre J and radius ρ is an excircle."]
@view normal [layers=main,-centres,-contacts,pointJ,candidate,mirror,-direction,-result] [ask="Let z=X−J. With n·z=ρ, how can we reflect n in JX? Why does that give a tangent from X?"] [note="Twice the projection minus the original vector gives m=2ρz/|z|²−n. This unit vector also satisfies m·z=ρ, so the line through X normal to m touches the excircle. To touch ω₂ as well we seek m·(X−O₂)=b."]
@view power [layers=main,centres,-contacts,pointJ,candidate,mirror,-direction,-result] [ask="With e=(1,0), X on ω₃ gives |z−r²e|²=r². If m+n=2ρz/|z|², what is (m+n)·(n+2re)?"] [note="Expanding yields |z|²=2r²zₓ+r²k=r(2rzₓ+ρ). Since n·z=ρ, the dot product is 2ρ(ρ+2rzₓ)/|z|²=2ρ/r=2k. This calculation is the one place where X must be on the third circle."]
@view shift [layers=main,centres,-contacts,pointJ,-candidate,mirror,direction,-result] [ask="Now (m+n)·(n+2re)=2k. Show O₂−J=−b(n+2re) using k=2b(r−u). What is m·(n+2re)?"] [note="Indeed O₂−J=(−bu−k,−bv)=−b(2r−u,v). Subtracting n·(n+2re)=1−2ru gives m·(n+2re)=2k−1+2ru=1−2r(r−u)=1−ρ/b."]
@view check [layers=main,centres,-contacts,pointJ,candidate,mirror,direction,result] [ask="Use m·z=ρ and m·(n+2re)=1−ρ/b. What distance does ω₂’s centre have from the new line? Did we need the farther root?"] [note="As X−O₂=z+b(n+2re), its dot product with the unit normal m is ρ+b(1−ρ/b)=b. This proves tangency to ω₂. The same reasoning applies to either intersection of BC with ω₃, in particular the specified farther one."]
# A secant and two tangents to the third circle
# Show centres to vary O₂ and R. Keep two distinct secant cuts. Check that the same point is farther from both B and C.
# Source: https://artofproblemsolving.com/community/c6h3305274p30506442
# Day 2, April 14, 2024. Proposed by Ivan Chan Kai Chin.

A = (0, 0)
O_1 = (-3, 0) [color=blue, layers=centres]
O_2 = on(ray(A, reflect(O_1, A)), 1.4) [color=teal, layers=centres]
R = on(ray(O_1, rotate(A, O_1, 90)), 3.3) [color=orange, layers=centres]
ω_1 = circle(O_1, A) [color=blue]
ω_2 = circle(O_2, A) [color=teal]
r = dist(O_1, R)
w = circle(O_1, radius(ω_1) + r) [hidden]
v = circle(O_2, radius(ω_2) + r) [hidden]
O_3 = intersect(w, v, orient(+)) [color=purple, layers=centres]
ω_3 = circle(O_3, r) [color=purple]
name1 = text(on(ω_1, 210), "ω_1") [color=blue, label_angle=210, label_dist=14]
name2 = text(on(ω_2, 260), "ω_2") [color=teal, label_angle=260, label_dist=14]
name3 = text(on(ω_3, 40), "ω_3") [color=purple, label_angle=40, label_dist=14]

T = tangent_point(A, ω_3, orient(+)) [color=orange, layers=contacts]
U = tangent_point(A, ω_3, orient(-)) [color=orange, layers=contacts]
ab = line(A, T)
ac = line(A, U)
B = intersect(ω_1, ab, other(A)) [label_angle=125, label_dist=13]
C = intersect(ω_1, ac, other(A)) [label_angle=225, label_dist=12]
bc = line(B, C)
X = intersect(bc, ω_3, far_from(B)) [color=purple]
Y = intersect(bc, ω_3, other(X)) [hidden]
Z = intersect(bc, ω_3, far_from(C)) [hidden]
claim X = Z

axis = line(A, O_3) [color=gray, dash=dashed, layers=centres]
o1 = segment(O_1, O_3) [color=blue, layers=centres]
o2 = segment(O_2, O_3) [color=teal, layers=centres]
diam = segment(O_1, O_2) [color=gray, layers=centres]

tu = segment(T, U) [color=orange, layers=contacts]
at = segment(A, T) [color=orange, layers=contacts]
au = segment(A, U) [color=orange, layers=contacts]

J = midpoint(T, U) [color=orange, layers=pointJ]

ex = circle(J, foot(J, bc)) [color=orange, layers=candidate]
rad = segment(J, foot(J, bc)) [color=orange, layers=candidate]
claim tangent(ab, ex)
claim tangent(ac, ex)

jx = segment(J, X) [color=orange, width=2, layers=mirror]

g = reflect(bc, line(X, J)) [color=teal, width=2, layers=direction]
claim tangent(g, ex)

jfoot = segment(J, foot(J, g)) [color=orange, layers=result]
ofoot = segment(O_2, foot(O_2, g)) [color=teal, layers=result]
claim tangent(g, ω_2)
