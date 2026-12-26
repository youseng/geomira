@version 2
@writeup "## ISL 2019 G5\n\nLet $ABCDE$ be a convex pentagon with $CD=DE$ and $\\angle EDC\\ne2\\cdot\\angle ADB$. Suppose that a point $P$ is located in the interior of the pentagon such that $AP=AE$ and $BP=BC$.\n\nProve that $P$ lies on the diagonal $CE$ if and only if $\\operatorname{area}(BCD)+\\operatorname{area}(ADE)$ $=\\operatorname{area}(ABD)+\\operatorname{area}(ABP)$.\n"
@title "ISL 2019 G5 · Separating an area identity into two factors"
@layer reflected [visible=false]
@layer doubled [visible=false]
@layer areas [visible=false]
@layer radius [visible=false]
@layer turn [visible=false]
@view reflect [layers=main,-reflected,-doubled,-areas,-radius,-turn] [ask="Let S = [BCD] + [ADE] − [ABD] − [ABP] in signed areas, with ABCDE counterclockwise. How could reflection absorb the last minus?"] [note="Choose counterclockwise order ABCDE. Reflect P across AB to R. With signed areas [ABR] = −[ABP], so the required difference is S = [BCD] + [ADE] − [ABD] + [ABR]. The new point also has AR = AE and BR = BC."]
@view double [layers=main,reflected,-doubled,-areas,-radius,-turn] [ask="Reflect P in AB to R, so [ABR] = −[ABP]. Double A, B about R to X, Y. Since AR = AE and BR = BC, where are right angles?"] [note="A is the midpoint of RX and AE = AR, so EX ⟂ RE whenever E ≠ X. Likewise CY ⟂ RC if C ≠ Y. The dilation sends the foot of R on AB to P, so P lies on XY and RP ⟂ XY."]
@view quarter [layers=main,reflected,doubled,-areas,-radius,-turn] [ask="With R as origin, EX ⟂ RE and CY ⟂ RC. If J turns 90° anticlockwise, why are X = E + t JE and Y = C + u JC?"] [note="The perpendiculars make X − E and Y − C scalar multiples of JE and JC. These signed multipliers also allow zero. Since X = 2A and Y = 2B, they encode exactly the two equal-distance constraints."]
@view expand [layers=main,reflected,doubled,areas,-radius,-turn] [ask="With X = 2A and Y = 2B, expand 2S in cross products. How can (JV)×W = −V·W bring in t and u?"] [note="Use 2[UVW] = U×V + V×W + W×U. The AB terms cancel, leaving 2S = E×A + (X − E)×D + B×C + (C − Y)×D. Now JV×W = −V·W, so 2S = t(|E|²/2 − E·D) − u(|C|²/2 − C·D)."]
@view factor [layers=main,reflected,-doubled,-areas,radius,-turn] [ask="Thus 4S = t(DE² − DR²) − u(DC² − DR²). Since DE = DC, why must S = 0 force t = u?"] [note="The other factor DE² − DR² cannot vanish. Otherwise AD is the perpendicular bisector of ER and BD that of CR. Successive reflections in AD and BD send E to R to C by a rotation of twice ∠ADB. The rays DA and DB lie in order inside angle EDC, forcing ∠EDC = 2∠ADB, excluded. Thus S = 0 exactly when t = u."]
@view direction [layers=main,reflected,doubled,-areas,-radius,-turn] [ask="We need t = u exactly when P lies on CE. Since X − P and JP are perpendicular to P, what can we say about E − P?"] [note="The vector (E − P) + t J(E − P) = X − P − t JP is perpendicular to P. Similarly (C − P) + u J(C − P) is perpendicular to P. Neither E − P nor C − P is zero because P is interior."]
@view rotate [layers=main,reflected,doubled,-areas,-radius,turn] [ask="Turning PE by arctan t and PC by arctan u gives lines perpendicular to RP. Why is t = u equivalent to collinearity?"] [note="The map v ↦ v + t Jv turns v by arctan t and rescales it. This rotation sends PE to a line perpendicular to RP. The other rotation sends PC to that direction too. Equal turns thus give the same starting line. Conversely if the starting lines agree, the turns agree modulo 180°. Both are strictly between −90° and 90°, hence equal. Convexity puts P on the segment CE."]
@view check [layers=main,-reflected,-doubled,areas,-radius,-turn] [ask="Both conditions are equivalent to t = u. If we allowed ∠EDC = 2∠ADB, which extra factor could give the area identity?"] [note="When D is equidistant from R, E and C, the area difference vanishes independently of the turns. The angle hypothesis rules out precisely the obstruction needed in the factor argument."]
# A pentagon and four triangle areas

A = (-3, 0)
B = (5, 2)
C = (10, 4)
E = (-6, 4)
D = on(perp_bisector(C, E), -1/3)
q = polygon(A, B, C, D, E)
P = intersect(circle(A, E), circle(B, C), same_side(C, line(A, B)))
s_1 = segment(A, P) [color=blue]
s_2 = segment(A, E) [color=blue]
s_3 = segment(B, P) [color=teal]
s_4 = segment(B, C) [color=teal]
s_5 = segment(C, E) [color=purple]
s_6 = segment(A, D) [color=gray, dash=dashed]
s_7 = segment(B, D) [color=gray, dash=dashed]

R = reflect(P, line(A, B)) [layers=reflected]
rp = segment(R, P) [color=purple, layers=reflected]
ar = segment(A, R) [color=gray, layers=reflected]
br = segment(B, R) [color=gray, layers=reflected]

X = reflect(R, A) [layers=doubled]
Y = reflect(R, B) [layers=doubled]
rx = segment(R, X) [color=blue, layers=doubled]
ry = segment(R, Y) [color=teal, layers=doubled]
re = segment(R, E) [color=blue, layers=doubled]
rc = segment(R, C) [color=teal, layers=doubled]
xe = segment(X, E) [color=orange, layers=doubled]
yc = segment(Y, C) [color=orange, layers=doubled]
xy = segment(X, Y) [color=orange, layers=doubled]

ade = polygon(A, D, E) [color=blue, layers=areas]
bcd = polygon(B, C, D) [color=teal, layers=areas]
abd = polygon(A, B, D) [color=purple, layers=areas]

dr = segment(D, R) [color=purple, layers=radius]
dc = segment(D, C) [color=orange, layers=radius]
de = segment(D, E) [color=orange, layers=radius]

ep = segment(E, P) [color=blue, layers=turn]
cp = segment(C, P) [color=teal, layers=turn]
