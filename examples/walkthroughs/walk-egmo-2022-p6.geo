@version 2
@writeup "## EGMO 2022 P6\n\nLet $ABCD$ be a cyclic quadrilateral with circumcentre $O$. Let the internal angle bisectors at $A$ and $B$ meet at $X$, the internal angle bisectors at $B$ and $C$ meet at $Y$, the internal angle bisectors at $C$ and $D$ meet at $Z$, and the internal angle bisectors at $D$ and $A$ meet at $W$. Further, let $AC$ and $BD$ meet at $P$. Suppose that the points $X, Y, Z, W, O$ and $P$ are distinct.\n\nProve that $O, X, Y, Z$ and $W$ lie on the same circle if and only if $P, X, Y, Z$ and $W$ lie on the same circle.\n"
@title "EGMO 2022 P6 · The same power test at two points"
@layer ring [visible=false]
@layer first [visible=false]
@layer areas [visible=false]
@layer spokes [visible=false]
@layer centre [visible=false]
@layer result [visible=false]
@view step_1 [layers=main,-ring,-first,-areas,-spokes,-centre,-result] [ask="Before testing O or P, why are X,Y,Z,W already cyclic? Compare the directions of the four bisectors."] [note="Take ABCD counterclockwise. Write A,B,C,D for the interior angles and a,b,c,d for their bisector lines. In directed angles modulo 180°, the turn from b to c is −(B + C)/2, by triangle BCY. The turn from a to d is (A + D)/2 by triangle ADW. These agree as the four angles sum to 360°, so ∠XYZ = ∠XWZ. Denote their circle by Γ."]
@view step_2 [layers=main,ring,-first,-areas,-spokes,-centre,-result] [ask="Write f(V) for power to Γ. How do the two secants at A and C express f(A)/f(C)?"] [note="The internal bisectors at adjacent vertices meet on both interior rays, by the angle sum in their triangle. So f(A) = AX·AW and f(C) = CY·CZ, both positive. We will compare the two factors using the sine rule in the four triangles along the sides."]
@view step_3 [layers=main,ring,first,-areas,-spokes,-centre,-result] [ask="AX = AB sin(B/2)/sin((A+B)/2). Pair this with CY at B. Which factors cancel after pairing AW with CZ at D?"] [note="AX/CY = (AB/BC) sin((B+C)/2)/sin((A+B)/2). Similarly AW/CZ = (AD/CD) sin((C+D)/2)/sin((A+D)/2). The sines cancel in the product because opposite half-sums add to 180°. Thus f(A)/f(C) = AB·AD/(BC·CD)."]
@view step_4 [layers=main,ring,-first,areas,-spokes,-centre,-result] [ask="The ratio is AB·AD/(BC·CD). How can areas of ABD and CBD turn it into PA/PC?"] [note="Those areas have ratio PA/PC since A and C lie on one line through P on opposite sides of BD. The sine area formula gives the same ratio as AB·AD/(CB·CD), since A and C are supplementary by cyclicity. By rotation f(B)/f(D) = PB/PD too. Seek another expression with these same ratios."]
@view step_5 [layers=main,ring,-first,-areas,spokes,-centre,-result] [ask="Let g be power to the original circle, m = PA·PC = PB·PD and h(V) = PV² + m − g(V). What are h(A), h(C) and h(P)?"] [note="We get h(A) = PA·AC, h(C) = PC·AC and h(P) = 2m since g(P) = −m. Thus h has the desired ratios on both diagonals. Crucially, h and f − g are affine functions, since expanding squared distances cancels the quadratic terms. Along a line their values interpolate linearly."]
@view step_6 [layers=main,ring,-first,-areas,spokes,centre,-result] [ask="The affine functions f − g and h are proportional at A and C. Why does one multiplier k work throughout the plane?"] [note="At the vertices g vanishes. The endpoint ratios therefore give f − g = k h on all of AC by linear interpolation. Likewise on BD, with the same multiplier because h(P) = 2m > 0. An affine function vanishing on two intersecting lines vanishes everywhere. Hence f − g = k h throughout the plane."]
@view step_7 [layers=main,ring,-first,-areas,-spokes,centre,-result] [ask="With R the original radius, m = R² − OP². Evaluate f − g = k h at P and O. Which factor is common?"] [note="At P we get f(P) + m = 2km, so f(P) = (2k − 1)m. At O we have h(O) = OP² + m + R² = 2R². Thus f(O) = (2k − 1)R². This is stronger than the proposed equivalence."]
@view step_8 [layers=main,ring,-first,-areas,-spokes,-centre,result] [ask="So f(P)/m = f(O)/R². Why does this settle both directions even when neither point is on Γ?"] [note="Both denominators are strictly positive. Thus the powers vanish together, exactly the two incidences requested. In a general picture like this one, they even have the same sign. The role of the auxiliary affine function was to compare the powers everywhere from just two endpoint ratios."]
# Bisectors inside a cyclic quadrilateral

O = (0, 0)
ω = circle(O, 5) [color=blue]
A = on(ω, 24)
B = on(ω, 191)
C = on(ω, 246)
D = on(ω, 349)
q = polygon(A, B, C, D)
a = bisector(D, A, B) [color=teal]
b = bisector(A, B, C) [color=teal]
c = bisector(B, C, D) [color=teal]
d = bisector(C, D, A) [color=teal]
X = intersect(a, b)
Y = intersect(b, c)
Z = intersect(c, d)
W = intersect(d, a) [label_angle=15]
u = segment(A, C) [color=gray, dash=dashed]
v = segment(B, D) [color=gray, dash=dashed]
P = intersect(u, v)

inner = circumcircle(X, Y, Z) [color=orange, layers=ring]

c_AX = segment(A, X) [color=purple, layers=first]
c_CY = segment(C, Y) [color=purple, layers=first]
c_AW = segment(A, W) [color=purple, layers=first]
c_CZ = segment(C, Z) [color=purple, layers=first]

f_AB = segment(A, B) [color=blue, layers=areas]
f_AD = segment(A, D) [color=blue, layers=areas]
f_BD = segment(B, D) [color=blue, layers=areas]
s_CB = segment(C, B) [color=orange, layers=areas]
s_CD = segment(C, D) [color=orange, layers=areas]

c_PA = segment(P, A) [color=purple, layers=spokes]
c_PC = segment(P, C) [color=purple, layers=spokes]
c_PB = segment(P, B) [color=purple, layers=spokes]
c_PD = segment(P, D) [color=purple, layers=spokes]

c_OP = segment(O, P) [color=teal, layers=centre]
c_OA = segment(O, A) [color=teal, layers=centre]

J = circumcenter(X, Y, Z) [color=orange, label_angle=35, label_dist=8, layers=result]
c_JO = segment(J, O) [color=orange, layers=result]
c_JP = segment(J, P) [color=orange, layers=result]
c_JX = segment(J, X) [color=orange, layers=result]
