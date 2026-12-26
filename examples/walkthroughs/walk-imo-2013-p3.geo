@version 2
@writeup "## IMO 2013 P3\n\nLet the excircle of triangle $ABC$ opposite the vertex $A$ be tangent to the side $BC$ at the point $A_1$. Define the points $B_1$ on $CA$ and $C_1$ on $AB$ analogously, using the excircles opposite $B$ and $C$, respectively. Suppose that the circumcentre of triangle $A_1B_1C_1$ lies on the circumcircle of triangle $ABC$. Prove that triangle $ABC$ is right-angled.\n\nThe excircle of triangle $ABC$ opposite the vertex $A$ is the circle that is tangent to the line segment $BC$, to the ray $AB$ beyond $B$, and to the ray $AC$ beyond $C$. The excircles opposite $B$ and $C$ are similarly defined.\n"
@title "IMO 2013 P3 · A circle through two reflected vertices"
@layer known [visible=true]
@layer ring [visible=false]
@layer pair [visible=false]
@layer candidate [visible=false]
@layer secants [visible=false]
@layer axis [visible=false]
@layer large [visible=false]
@view start [layers=main,known,-ring,-pair,-candidate,-secants,-axis,-large] [ask="K is on the outer circle, but all three contacts are strictly inside it. Where do the contacts lie on their own circle?"] [note="The tangent at K puts all three contacts in one open half-plane through K. Hence on their circle centered at K they lie in an open semicircle. Relabel so that A₁ is the middle contact on this short arc."]
@view side [layers=main,known,ring,-pair,-candidate,-secants,-axis,-large] [ask="A₁ lies on the minor arc B₁C₁ of the contact circle. Which side of B₁C₁ contains K relative to A?"] [note="K is opposite A₁ across B₁C₁, since the center and the minor arc are on opposite sides of a chord. A is also opposite A₁ because B₁C₁ cuts the two sides from A. So A and K are on the same side. This will select the correct intersection of a line and the outer circle."]
@view lengths [layers=main,known,-ring,pair,-candidate,-secants,-axis,-large] [ask="Let a,b,c be opposite A,B,C and s the semiperimeter. Put p = s − a, q = s − b, r = s − c. Find BA₁ and CA₁."] [note="Equal tangent lengths to the A-excircle give c + BA₁ = b + CA₁. Also BA₁ + CA₁ = a, so BA₁ = r and CA₁ = q. Cycling the letters yields CB₁ = BC₁ = p, AB₁ = r and AC₁ = q."]
@view candidate [layers=main,-known,-ring,-pair,candidate,-secants,-axis,-large] [ask="Try X, the midpoint of the outer arc BC containing A. Reflect B and C in the external bisector at A. Which circle appears?"] [note="The opposite arc midpoint lies on the internal bisector. The two midpoints form a diameter, so the midpoint X on the A side lies on the external bisector, also true if X = A. Reflection in this line sends B to L beyond A on CA and C to M beyond A on BA. Thus AL = c and AM = b. Since X is fixed and XB = XC, the circle centered at X through B also contains C,L,M."]
@view secants [layers=main,-known,-ring,-pair,candidate,secants,-axis,-large] [ask="Use the circle centered at X through B,C,L,M. Why are CB₁·B₁L and BC₁·C₁M equal, and what does that give us?"] [note="CB₁ = BC₁ = p, while B₁L = r + c = s and C₁M = q + b = s. Power of a point now gives XB² − XB₁² = ps = XB² − XC₁². Hence X is on the perpendicular bisector of B₁C₁, just like K."]
@view identify [layers=main,-known,-ring,-pair,candidate,-secants,axis,-large] [ask="X lies on the external bisector at A and the perpendicular bisector of B₁C₁. Apply the arc midpoint rule to triangle AB₁C₁."] [note="For this smaller triangle the same two lines meet at the midpoint of the arc B₁C₁ containing A. They have a unique intersection since the internal bisector enters the segment B₁C₁. Thus X is on the same side of B₁C₁ as A. The perpendicular bisector crosses the outer circle once on each side since the midpoint of B₁C₁ is inside it. We conclude X = K."]
@view power [layers=main,known,-ring,pair,-candidate,-secants,-axis,large] [ask="Now X = K. Compare BA₁·A₁C with the earlier product ps. What relation among p,q,r follows?"] [note="Our circle centered at K through B and C gives KB² − KA₁² = BA₁·A₁C = rq. Since KA₁ = KB₁ this equals ps. Finally a = q + r, b = r + p and c = p + q, so b² + c² − a² = 2[p(p + q + r) − qr] = 2(ps − qr) = 0. The right angle is at A."]
@view check [layers=main,known,ring,-pair,-candidate,-secants,-axis,large] [ask="The products give b² + c² = a². If the angle at A is right to begin with, can you reverse the construction?"] [note="Yes. For any triangle the candidate X on the outer circle satisfies XB² − XB₁² = XB² − XC₁² = ps, while XB² − XA₁² = qr. A right angle at A makes the products equal. Thus X is the contact triangle’s circumcenter and lies on the outer circle as claimed in the converse."]

B = (-4, 0)
C = (4, 0)
A = (2.4, 3.2)
abc = polygon(A, B, C)
w = circumcircle(A, B, C) [color=blue]
A_1 = foot(excenter(A, B, C), line(B, C))
B_1 = foot(excenter(B, C, A), line(C, A)) [label_angle=10, label_dist=13]
C_1 = foot(excenter(C, A, B), line(A, B)) [label_angle=100, label_dist=9]
u = polygon(A_1, B_1, C_1) [color=teal]
K = circumcenter(A_1, B_1, C_1) [color=purple, layers=known]

contact = circle(K, A_1) [color=purple, dash=dashed, layers=ring]
kb = segment(K, B_1) [color=purple, layers=ring]
kc = segment(K, C_1) [color=purple, layers=ring]

ba = segment(B, A_1) [color=orange, width=2, layers=pair]
ac = segment(A_1, C) [color=purple, width=2, layers=pair]
cb = segment(C, B_1) [color=teal, width=2, layers=pair]
bc = segment(B, C_1) [color=teal, width=2, layers=pair]

axisA = ext_bisector(B, A, C) [color=orange, dash=dashed, layers=candidate]
X = intersect(w, perp_bisector(B, C), same_side(A, line(B, C))) [color=orange, layers=candidate]
xb = segment(X, B) [color=orange, layers=candidate]
xc = segment(X, C) [color=orange, layers=candidate]

L = reflect(B, axisA) [layers=secants]
M = reflect(C, axisA) [layers=secants]
cl = segment(C, L) [color=orange, layers=secants]
bm = segment(B, M) [color=orange, layers=secants]
largeX = circle(X, B) [color=orange, layers=secants]

mid = perp_bisector(B_1, C_1) [color=purple, dash=dashed, layers=axis]
small = circle(A, B_1, C_1) [color=purple, dash=dashed, layers=axis]

largeK = circle(K, B) [color=orange, layers=large]
ka = segment(K, A_1) [color=purple, layers=large]
