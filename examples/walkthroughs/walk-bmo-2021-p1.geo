@version 2
@writeup "## BMO 2021 P1\n\nLet $ABC$ be a triangle with $AB<AC$. Let $\\omega$ be a circle passing through $B, C$ and assume that $A$ is inside $\\omega$. Suppose $X, Y$ lie on $\\omega$ such that $\\angle BXA=\\angle AYC$. Suppose also that $X$ and $C$ lie on opposite sides of the line $AB$ and that $Y$ and $B$ lie on opposite sides of the line $AC$.\n\nShow that, as $X, Y$ vary on $\\omega$, the line $XY$ passes through a fixed point.\n"
@title "BMO 2021 P1 · Parallel chords reveal a fixed point"
@layer extensions [visible=false]
@layer line [visible=false]
@layer small [visible=false]
@layer locate [visible=false]
@layer result [visible=false]
@layer center1 [visible=false]
@view start [layers=main,-extensions,-line,-small,-locate,-result,-center1] [ask="Extend XA and YA across A to meet ω again at U and V. How do the two side conditions orient the given angles?"] [note="Take A above the directed line BC. Since X is across AB from C, the turn from XB to XA is positive. Likewise Y across AC from B makes the turn from YA to YC positive. Because A is interior, rays XA and YA continue to U,V. Thus ∠BXU = ∠VYC as directed angles."]
@view chords [layers=main,extensions,-line,-small,-locate,-result,-center1] [ask="The two directed inscribed angles are equal. What does this imply about chords UV and BC?"] [note="Double the angles to obtain equal directed central arcs from B to U and from V to C. If b,u,v,c denote the arguments about the circle center, then u−b = c−v modulo 360°. Thus u+v = b+c. The direction of any chord is the mean of its endpoint arguments plus 90° modulo 180°, giving UV ∥ BC."]
@view invert [layers=main,extensions,line,-small,-locate,-result,-center1] [ask="Invert with center A and signed power −AX·AU. Why is (AXY) tangent to the line ℓ through A parallel to BC?"] [note="The interior chord theorem says AX·AU = AY·AV, so the negative inversion swaps X,U and Y,V. It takes line UV to (AXY), whose tangent at A is parallel to UV. If UV itself passes through A, then XY already equals ℓ."]
@view power [layers=main,-extensions,line,small,-locate,-result,center1] [ask="For P on ℓ, the power in (AXY) is PA². What equation puts P on the common chord XY of that circle and ω?"] [note="Write O and R for the center and radius of ω. Equal powers mean PO²−R² = PA². This equation uses only the fixed data. To see it gives a single point on ℓ, turn it into a perpendicular bisector."]
@view fixed [layers=main,-extensions,line,-small,locate,-result,center1] [ask="Take A′ on ray OA with OA·OA′ = R². Why is PO²−R² = PA² equivalent to PA = PA′?"] [note="With O as origin, expansion gives 2P·A = |A|²+R² = (A+A′)·A. This is the perpendicular bisector of AA′ because A′ is a positive multiple of A, different from A. It meets ℓ uniquely since AB < AC implies OA is not perpendicular to BC."]
@view finish [layers=main,-extensions,line,small,locate,result,center1] [ask="The fixed point P is ℓ intersected with the perpendicular bisector of AA′. How does this cover the exceptional chord through A?"] [note="Usually the common chord of ω and (AXY) is their radical axis, so P lies on XY. In the remaining case XY is ℓ, which contains P by construction. The same point therefore works in both cases."]
# Two moving points with equal angles

A = (-1.6, 3)
B = (-4, 0)
C = (4, 0)
abc = polygon(A, B, C)
O = rotate(divide(midpoint(B, C), C, 3/8), midpoint(B, C), 90) [color=blue, layers=center1]
ω = circle(O, B) [color=blue, label="ω"]
X = on(ω, 135)
J = intersect(perp_bisector(A, C), rotate(line(A, C), A, 90 - angle(B, X, A))) [hidden]
Y = intersect(ω, circle(J, C), other(C))
x = segment(B, X) [color=teal]
y = segment(C, Y) [color=teal]
a = segment(X, A)
b = segment(Y, A)
l = line(X, Y) [color=purple, layers=result]

U = intersect(ω, line(A, X), other(X)) [color=orange, layers=extensions]
V = intersect(ω, line(A, Y), other(Y)) [color=orange, layers=extensions]
au = segment(A, U) [color=orange, dash=dashed, layers=extensions]
av = segment(A, V) [color=orange, dash=dashed, layers=extensions]
uv = segment(U, V) [color=orange, width=2, layers=extensions]

ell = parallel(A, line(B, C)) [color=orange, layers=line]

g = circumcircle(A, X, Y) [color=teal, layers=small]

A' = homothety(A, O, dist(O,B)*dist(O,B)/(dist(O,A)*dist(O,A))) [color=blue, layers=locate]
oa = segment(O, A') [color=gray, dash=dashed, layers=locate]
bis = perp_bisector(A, A') [color=blue, layers=locate]
P = intersect(bis, ell) [color=purple, layers=locate]
