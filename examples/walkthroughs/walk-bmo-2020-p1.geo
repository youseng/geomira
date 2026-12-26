@version 2
@writeup "## BMO 2020 P1\n\nLet $ABC$ be an acute triangle with $AB=AC$, let $D$ be the midpoint of the side $AC$, and let $\\gamma$ be the circumcircle of the triangle $ABD$. The tangent of $\\gamma$ at $A$ crosses the line $BC$ at $E$. Let $O$ be the circumcentre of the triangle $ABE$. Prove that the midpoint of the segment $AO$ lies on $\\gamma$.\n"
@title "BMO 2020 P1 · A circumcenter that is also a centroid"
@layer mirror [visible=false]
@layer height [visible=false]
@layer median [visible=false]
@layer original [visible=false]
@layer answer [visible=false]
@layer foot [visible=false]
@view start [layers=main,-mirror,-height,-median,-original,-answer,-foot] [ask="First predict E by reflecting B in C to get E′. Reflect A across BC to A′. Why would E′A′ be parallel to BD?"] [note="The midpoint J of BC is also the midpoint of AA′ by AB = AC. In position vectors A′ = B+C−A, while E′ = 2C−B. Hence A′−E′ = 2B−A−C = 2(B−D), giving the parallel."]
@view reflect [layers=main,mirror,-height,-median,-original,-answer,foot] [ask="We have E′A′ ∥ BD and A′C ∥ AB. Which tangent test identifies E′ with E?"] [note="Reflection reverses directed angles, so ∠E′AC = −∠E′A′C = ∠ABD modulo 180°. The converse tangent–chord theorem for AD gives the tangent AE′ at A. Thus E′ = E, and C bisects BE."]
@view median [layers=main,-mirror,height,-median,-original,-answer,foot] [ask="Consequently OC ⟂ BC when O ≠ C. Locate the projections of A,B,O onto BC. Where does the centroid G of ABO project?"] [note="If O = C, then M = D and the claim follows at once. Otherwise the three projections are J,B,C. Their average is J since B,C are symmetric about J. Projection preserves centroids, so G belongs to the perpendicular bisector of BC."]
@view center [layers=main,-mirror,height,median,-original,-answer,foot] [ask="Why does G also lie on the perpendicular bisector of AB? What role does the target midpoint M play?"] [note="Since OA = OB, the median from O in triangle ABO is the perpendicular bisector of AB. Thus G is the circumcenter of ABC. The median from B goes through the midpoint M of AO, hence B,G,M are collinear."]
@view angle [layers=main,-mirror,-height,median,original,-answer,-foot] [ask="Use G as circumcenter of ABC. Find ∠ABM and compare it with the angle between DA and the perpendicular to BC."] [note="Write c = ∠ACB. From ∠AGB = 2c and GA = GB, the ordinary ∠ABG is 90°−c. With A above BC directed to the right, ∠ABM = c−90° modulo 180°. Since D and M bisect AC and AO, DM ∥ CO is perpendicular to BC, so ∠ADM = c−90° as well."]
@view finish [layers=main,-mirror,-height,median,original,answer,-foot] [ask="The equal angles give A,B,D,M cyclic. What made a centroid useful in this circle question?"] [note="It put the target midpoint on a median, then turned that median into a known radius direction by locating the centroid on two perpendicular bisectors. The projection of a centroid can often be found before the centroid itself."]
# A tangent and a midpoint in an isosceles triangle

B = (-4, 0)
C = (4, 0)
J = midpoint(B, C) [layers=foot]
A = rotate(divide(J, C, 5/2), J, 90)
abc = polygon(A, B, C)
D = midpoint(A, C)
γ = circumcircle(A, B, D) [color=blue, label="γ", label_angle=65, label_dist=20]
K = circumcenter(A, B, D) [hidden]
E = intersect(perp(A, line(A, K)), line(B, C))
t = segment(A, E) [color=teal]
e = segment(C, E)
O = circumcenter(A, B, E)
m = segment(A, O) [color=purple]
M = midpoint(A, O) [color=purple, layers=median]

A' = reflect(A, line(B, C)) [color=orange, layers=mirror]
aa = segment(A, A') [color=gray, dash=dashed, layers=mirror]
ca = segment(C, A') [color=teal, layers=mirror]
ea = segment(E, A') [color=orange, layers=mirror]
bd = segment(B, D) [color=orange, layers=mirror]

oc = line(O, C) [color=teal, dash=dashed, layers=height]
ax = line(A, J) [color=orange, layers=height]
ob = segment(O, B) [color=teal, layers=height]

G = centroid(A, B, O) [color=orange, layers=median]
bm = segment(B, M) [color=orange, layers=median]
med = segment(O, midpoint(A, B)) [color=orange, layers=median]

abc1 = circumcircle(A, B, C) [color=gray, dash=dashed, layers=original]
dm = segment(D, M) [color=purple, width=2, layers=original]

test = mark_angle(A, B, M) [color=orange, layers=answer]
