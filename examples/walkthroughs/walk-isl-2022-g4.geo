@version 2
@writeup "## ISL 2022 G4\n\nLet $ABC$ be an acute-angled triangle with $AC>AB$, let $O$ be its circumcentre, and let $D$ be a point on the segment $BC$. The line through $D$ perpendicular to $BC$ intersects the lines $AO$, $AC$ and $AB$ at $W$, $X$ and $Y$, respectively. The circumcircles of triangles $AXY$ and $ABC$ intersect again at $Z\\ne A$.\n\nProve that if $OW=OD$, then $DZ$ is tangent to the circle $AXY$.\n"
@title "ISL 2022 G4 · Find the reflection before the tangent"
@layer base [visible=false]
@layer axis [visible=false]
@layer bridge [visible=false]
@layer pair [visible=false]
@layer tangent [visible=false]
@view read [layers=main,-base,-axis,-bridge,-pair,-tangent] [ask="Take W and D distinct, as drawn. Could OW = OD be part of a right triangle with its third vertex still missing?"] [note="Delay the tangent test. Ask which two lines already pass through W and D. Since WD ⟂ BC and W lies on AO, extending WO to the base completes a right triangle."]
@view base [layers=main,base,-axis,-bridge,-pair,-tangent] [ask="Call AO ∩ BC the point E. Why must O bisect WE? Which reflection now exchanges E and D?"] [note="In right triangle WDE, the midpoint of the hypotenuse is equidistant from W and D. It is the unique intersection of the perpendicular bisector of WD with WE, so it is O. Thus OE = OD. Both D and E lie on BC."]
@view axis [layers=main,base,axis,-bridge,-pair,-tangent] [ask="The perpendicular bisector of BC swaps D and E. Where would the reflection of A lie? What else must Z satisfy?"] [note="The axis passes through O, so the reflection A′ lies on the blue circle, with AA′ parallel to BC. Do not assume A′ = Z. Search for a second circle that certifies this. Try carrying ∠ZXY first to A and then to C."]
@view circle [layers=main,-base,-axis,bridge,-pair,-tangent] [ask="∠ZXD = ∠ZAY = ∠ZCD puts Z on circle CDX. How could you put the reflection of A on it too?"] [note="Use directed angles modulo 180°. X, Y and D are aligned, AXYZ is cyclic, AY is AB and ABCZ is cyclic. To test A′, compare ∠DA′C with ∠DXC. Reflect the first angle, reversing the order of the rays."]
@view match [layers=main,base,axis,bridge,pair,-tangent] [ask="∠DA′C = ∠BAO = 90° − ∠ACB = ∠DXC. Why does this identify A′ with Z?"] [note="Reflection swaps D with E and C with B. Use OA = OB and ∠AOB = 2∠ACB for the middle value. XD ⟂ BC gives the last one. The blue and purple circles already share C. A′ cannot be C, since that would give A = B. So A′ = Z and AZ ∥ BC."]
@view chord [layers=main,-base,-axis,bridge,pair,tangent] [ask="With AZ ∥ BC, turn ∠AZD into an angle at D, then at X, then at Y. Which chord do you need?"] [note="∠AZD = ∠CDZ = ∠CXZ = ∠AXZ = ∠AYZ modulo 180°. The first equality uses the parallel lines, the second circle CDX, and the last circle AXY. This is the converse tangent–chord test for chord AZ."]
@view finish [layers=main,-base,-axis,-bridge,pair,tangent] [ask="What did we use OW = OD for? If AO already passes through D then W = D. Does the same conclusion follow?"] [note="Placing Z on (CDX) used only the circles and alignments. Reflection required a nondegenerate WDE. If W = D the equality is automatic. Try A = (−1,3), B = (−2,0), C = (2,0), O = (0,1), D = W = (1/2,0). Then X = (1/2,3/2), Y = (1/2,15/2) and Z = (29/13,15/13). DZ² = 225/52 whereas DX·DY = 45/4. The line fails the tangent test. This explains why we distinguished W from D at the start."]
# A perpendicular through the base and two equal distances
# Use the distinct points W and D in this construction. The distance equation also allows W = D if coincidence is permitted.

A = (-2, 5)
B = (-4, 0)
C = (4, 0)
abc = polygon(A, B, C)
w = circumcircle(A, B, C) [color=blue]
O = center(w)
W = intersect(line(A, O), reflect(line(B, C), O))
D = foot(W, B, C)
m = perp(D, line(B, C)) [color=gray]
X = intersect(m, line(A, C))
Y = intersect(m, line(A, B))
u = circumcircle(A, X, Y) [color=teal]
Z = intersect(u, w, other(A))
s_1 = segment(A, W) [color=gray]
s_2 = segment(O, D) [color=gray]
s_3 = segment(A, X) [color=gray]
s_4 = segment(A, Y) [color=gray]
s_5 = segment(D, Z) [color=purple, layers=tangent]

E = intersect(line(A, O), line(B, C)) [layers=base]
ae = segment(A, E) [color=orange, layers=base]
md = mark_segment(O, D) [color=orange, layers=base]
mw = mark_segment(O, W) [color=orange, layers=base]

bis = perp_bisector(B, C) [color=red, dash=dashed, layers=axis]
me = mark_segment(O, E) [color=orange, layers=axis]

k = circumcircle(C, D, X) [color=purple, dash=dashed, layers=bridge]
cx = segment(C, Z) [color=purple, layers=bridge]

az = segment(A, Z) [color=orange, layers=pair]
bc = segment(B, C) [color=orange, layers=pair]

za = mark_angle(A, Z, D) [color=purple, layers=tangent]
ya = mark_angle(A, Y, Z) [color=purple, layers=tangent]

claim concyclic(C, D, X, Z)
claim parallel(AZ, BC)
claim tangent(DZ, u)
