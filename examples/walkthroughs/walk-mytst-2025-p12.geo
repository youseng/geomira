@version 2
@writeup "## Malaysian IMO TST 2025 P12\n\nTwo circles $\\omega_1$ and $\\omega_2$ are externally tangent at a point $A$. Let $\\ell$ be a line tangent to $\\omega_1$ at $B\\ne A$ and $\\omega_2$ at $C\\ne A$. Let $BX$ and $CY$ be diameters in $\\omega_1$ and $\\omega_2$ respectively. Suppose points $P$ and $Q$ lies on $\\omega_2$ such that $XP$ and $XQ$ are tangent to $\\omega_2$, and points $R$ and $S$ lies on $\\omega_1$ such that $YR$ and $YS$ are tangent to $\\omega_1$.\n\na) Prove that the points $P,Q,R,S$ lie on a circle $\\Gamma$.\n\nb) Prove that the four segments $XP,XQ,YR,YS$ determine a quadrilateral with an incircle $\\gamma$, and its radius is $\\frac{1}{\\sqrt{5}}$ times the radius of $\\Gamma$.\n"
@title "Malaysian IMO TST 2025 P12 · What a single perpendicular tells us"
@layer centres [visible=false]
@layer lines [visible=false]
@layer height [visible=false]
@layer small [visible=false]
@layer big [visible=false]
@layer corners [visible=false]
@layer meet [visible=false]
@view start [layers=main,-centres,-lines,-height,-small,-big,-corners,-meet] [ask="The four tangents come in two pairs. Before comparing them, can you match XP to a length on the first circle?"] [note="Write u and v for the radii. Choose the side of BC containing the circles as up. With B = (0,0), C = (d,0), the centre distance gives d² + (u − v)² = (u + v)². So d = 2√(uv). Now try the power of X in the second circle."]
@view length [layers=main,centres,-lines,-height,-small,-big,-corners,-meet] [ask="Can you explain why XP = XQ = XB without finding either point of tangency?"] [note="We have XO₂² = d² + (2u − v)² = 4u² + v². Hence XP = XQ = 2u. Likewise YR = YS = 2v. This gives a useful right triangle XPO₂. Which point on its hypotenuse is equally far from both tangents out of X and also from both tangents out of Y?"]
@view divide [layers=main,centres,lines,-height,-small,-big,-corners,meet] [ask="Where do XO₂ and YO₁ meet? How does I divide those two segments?"] [note="The coordinates X = (0,2u), O₂ = (d,v), Y = (d,2v), O₁ = (0,u) give I = (du,3uv)/(u+v). Thus XI/XO₂ = u/(u+v), while YI/YO₁ = v/(u+v). Compare the distances from I to all four tangent lines."]
@view feet [layers=main,centres,lines,height,-small,-big,-corners,meet] [ask="If H is the foot from I to XP and r = uv/(u+v), can you find IH and HP?"] [note="Right triangles XIH and XO₂P are similar. Thus IH = v·u/(u+v) = r, and HP = XP·v/(u+v) = 2r. The same right triangle of legs r and 2r occurs at Q, R and S. In particular each foot lies strictly inside the corresponding segment."]
@view large [layers=main,-centres,-lines,height,-small,big,-corners,meet] [ask="What are the four distances IP, IQ, IR, IS? What does this say about part a?"] [note="Their squares are r² + (2r)² = 5r². The four points lie on Γ with centre I. Meanwhile the circle of radius r about I touches each line. That gives the radius ratio, but is it enough to conclude that the segments form a quadrilateral?"]
@view equal [layers=main,-centres,-lines,height,small,-big,-corners,meet] [ask="Consider the equal-radii case. How many distinct tangent lines do the four segments then give?"] [note="For u = v the two tops X and Y are level. One tangent from each is the same segment XY, since this line touches the two circles at X and Y. Only three distinct lines remain. Part a and the radius calculation still make sense, but a genuine quadrilateral in part b needs u ≠ v. The bundled slider keeps u > v."]
@view order [layers=main,-centres,lines,-height,small,-big,corners,meet] [ask="For unequal radii, which angles around I would certify that the four tangents enclose a quadrilateral?"] [note="Let α and β be the half-angles at X and Y. Set S₀ = α + β and δ = 180° − ∠XIY. The contact radii for the lines out of X sit at offsets ±(90° − α) from IX. Likewise for Y. In cyclic order the proposed gaps are 180° − 2α, S₀ − δ, 180° − 2β and S₀ + δ. We need each gap strictly between 0° and 180°."]
@view cosines [layers=main,centres,lines,-height,small,-big,-corners,meet] [ask="Write w = (u+v)/√(uv). Can the two new gaps be compared without solving for the angles?"] [note="Put D = XO₂·YO₁/(uv). From tan α = v/(2u), tan β = u/(2v), addition gives D cos S₀ = 3 and D sin S₀ = 2w² − 4. The vectors (−d,2u−v) and (−d,u−2v) point along IX and opposite IY. Their dot product and absolute determinant give D cos δ = 2w² − 5 and D sin δ = 2w. All these values are positive."]
@view bound [layers=main,-centres,-lines,-height,small,-big,corners,meet] [ask="How far from a contact point is the intersection of two tangents separated by a contact angle g?"] [note="The two radii and angle bisector give distance r tan(g/2). Here tan((S₀ ± δ)/2) = (sin S₀ ± sin δ)/(cos S₀ + cos δ) = (w ± 2)/(w ± 1). Since w > 2, both values are positive and smaller than 2. Thus both gaps lie in (0°,180°), and the two remaining vertices lie less than 2r beyond each foot, within the original segments."]
@view ratio [layers=main,-centres,-lines,height,small,big,corners,meet] [ask="Which step would have been missing had we checked only distances to the four lines?"] [note="Successive tangents to a circle with all contact gaps below 180° bound a convex quadrilateral. Each neighbouring intersection is outside the circle in the direction of the shorter arc midpoint, so lies inside the other two supporting half-planes. The previous step checked the available lengths. Thus for unequal radii the incircle is γ and its radius is 1/√5 of the radius of Γ."]
# Four tangent segments and two circles
# In centres, move O₁ above B for either radius order. Use scale for small adjustments. The quadrilateral needs unequal radii.
# Source: https://artofproblemsolving.com/community/c4305847
# Day 4, March 6, 2025. Proposed by Ivan Chan Kai Chin.

B = (-2, 0)
C = (2, 0)
ell = line(B, C)
ellName = text(homothety(C, B, -0.38), "ℓ") [label_angle=270, label_dist=8]
scale = param(0.6, 0.94, 0.75)
O_1 = on(ray(B, homothety(rotate(C, B, 90), B, scale)), 1) [color=blue, layers=centres]
k = ratio(B, O_1, B, C)
O_2 = homothety(rotate(B, C, -90), C, 1 / (4 * k)) [color=blue, layers=centres]
ω_1 = circle(O_1, B) [color=blue]
ω_2 = circle(O_2, C) [color=blue]
A = divide(O_1, O_2, radius(ω_1) / (radius(ω_1) + radius(ω_2))) [color=blue]
name1 = text(on(ω_1, 150), "ω_1") [color=blue, label_angle=150, label_dist=11]
name2 = text(on(ω_2, 340), "ω_2") [color=blue, label_angle=344, label_dist=9]
X = reflect(B, O_1)
Y = reflect(C, O_2)
bx = segment(B, X)
cy = segment(C, Y)
P = tangent_point(X, ω_2, orient(-))
Q = tangent_point(X, ω_2, orient(+))
R = tangent_point(Y, ω_1, orient(-))
S = tangent_point(Y, ω_1, orient(+))
xp = segment(X, P)
xq = segment(X, Q)
yr = segment(Y, R)
ys = segment(Y, S)
M = intersect(xp, ys) [color=orange, label_angle=345, label_dist=14, layers=corners]
N = intersect(xq, yr) [color=orange, layers=corners]
Γ = circle(P, Q, R) [color=teal, width=2, layers=big]
I = intersect(bisector(P, X, Q), bisector(R, Y, S)) [color=purple, label_angle=75, label_dist=9, layers=meet]
γ = circle(I, foot(I, X, P)) [color=purple, width=2, layers=small]
largeName = text(on(Γ, 176), "Γ") [color=teal, label_angle=176, label_dist=9, layers=big]
smallName = text(on(γ, 174), "γ") [color=purple, label_angle=105, label_dist=9, layers=small]

xo = segment(X, O_2) [color=orange, layers=lines]
yo = segment(Y, O_1) [color=orange, layers=lines]

H = foot(I, X, P) [color=orange, layers=height]
ih = segment(I, H) [color=orange, width=2, layers=height]
ip = segment(I, P) [color=teal, layers=height]

claim S on Γ
claim XP = XB
claim YR = YC
claim HP = 2 * IH
claim IP = IR
claim IQ = IS
