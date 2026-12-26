@version 2
@writeup "## ISL 2016 G7\n\nLet $I$ be the incentre of a non-equilateral triangle $ABC$, $I_A$ be the $A$-excentre, $I'_A$ be the reflection of $I_A$ in $BC$, and $l_A$ be the reflection of line $AI'_A$ in $AI$. Define points $I_B,I'_B$ and line $l_B$ analogously. Let $P$ be the intersection point of $l_A$ and $l_B$.\n\n(a) Prove that $P$ lies on line $OI$ where $O$ is the circumcentre of triangle $ABC$.\n\n(b) Let one of the tangents from $P$ to the incircle of triangle $ABC$ meet the circumcircle at points $X$ and $Y$.\n\nShow that $\\angle XIY=120^\\circ$.\n"
@title "ISL 2016 G7 · Inverting the incenter to find a fixed angle"
@layer aside [visible=true]
@layer bside [visible=true]
@layer both [visible=true]
@layer secant [visible=false]
@layer match [visible=false]
@layer altitude [visible=false]
@layer ring [visible=false]
@layer products [visible=false]
@layer axis [visible=false]
@layer cyclic [visible=false]
@layer feet [visible=false]
@layer finish [visible=false]
@view step_1 [layers=main,aside,bside,both,-secant,-match,-altitude,-ring,-products,-axis,-cyclic,-feet,-finish] [ask="Write J,K for I_A,I_B and J′,K′ for their reflected points. What map swaps B,C and keeps AI as a symmetry axis?"] [note="At A, invert with squared radius k = AB·AC, then reflect in AI. The two operations commute, so the map is its own inverse. It swaps B and C and sends J′ to some point on the prescribed reflected line through A. Call this image L for now. Identify L without using B’s reflected line."]
@view step_2 [layers=main,aside,-bside,-both,-secant,match,-altitude,-ring,-products,-axis,-cyclic,-feet,-finish] [ask="The map sends J′ to L. Why does it swap I and J? Compare triangles ABI and AJC."] [note="Their angles at A agree. Also ∠AJC = 180° − A/2 − (90° + C/2) = B/2 = ∠ABI since CJ is the external bisector at C. Therefore AB/AJ = AI/AC, or AI·AJ = k. As I and J lie on ray AI, the map swaps them."]
@view step_3 [layers=main,aside,-bside,-both,-secant,match,altitude,-ring,-products,-axis,-cyclic,-feet,-finish] [ask="Let U be the reflection of A in BC and R the circumradius. How does AU·AO = k identify the image of O?"] [note="The altitude length is AB sin B = AB·AC/(2R), so AU·AO = k. The altitude ray from A is the reflection of AO in AI. Indeed with C above a horizontal AB directed rightward, AO makes angle 90° − C with AB and AU makes angle 90° − B, since AU is perpendicular to BC. Their sum is A, so reflection in AI exchanges the rays even for an obtuse triangle. Hence O maps to U. Seek a circle through A,U,J,J′ because inversion sends a circle through A to a line."]
@view step_4 [layers=main,aside,-bside,-both,-secant,-match,altitude,ring,-products,-axis,-cyclic,-feet,-finish] [ask="Why are A,U,J,J′ cyclic, and why are their images O,I,L on one line with I and L on the same ray from O?"] [note="First assume AB ≠ AC. The perpendicular bisectors of AU and JJ′ are both BC. The line BC meets the perpendicular bisector of AJ at a center equidistant from all four points. The resulting circle through A maps to a line containing O,I,L. Also J,J′ are on the same side of AU since JJ′ ∥ AU. Inversion preserves this side relation, and reflection puts I,L on the same side of AO. Thus they lie on the same ray from O."]
@view step_5 [layers=main,aside,-bside,-both,-secant,-match,altitude,ring,products,-axis,-cyclic,-feet,-finish] [ask="Under inversion, a distance UV scales by k/(AU·AV). Use UJ = AJ′ and UJ′ = AJ to find OI·OL."] [note="For the pair U,J the image distance is OI = k·UJ/(AU·AJ). For U,J′ we get OL = k·UJ′/(AU·AJ′). These formulas follow by similar triangles and are unchanged by reflection. Multiplying and canceling by the symmetry in BC gives OI·OL = (k/AU)² = R². Thus L is the inverse of I in the circumcircle, independent of the vertex used."]
@view step_6 [layers=main,-aside,-bside,both,secant,-match,-altitude,-ring,-products,axis,-cyclic,-feet,-finish] [ask="Assume the two reflected lines meet in a unique point P. Why must it be the inverse of I? How does that put O,I,X,Y on a circle?"] [note="When ∠C = 60°, the exterior bisector at C reflects across CB and CA onto CA and CB respectively. Thus J′ lies on AC, K′ on BC, and both reflected lines coincide with AB. This explains why a unique intersection matters. The same argument at B gives the same inverse. If the triangle is isosceles at either vertex, its reflected line there is already the axis OI, and the argument at the other vertex applies. Since I is inside the circumcircle, the order is O,I,P. Now PX·PY = PO² − R² = PO·PI by OI·OP = R². The converse secant theorem gives cyclic OIXY."]
@view step_7 [layers=main,-aside,-bside,-both,secant,-match,-altitude,-ring,-products,axis,cyclic,feet,-finish] [ask="Let D,T be the feet from O,I to XY. Why is OD exactly half the circumradius?"] [note="Write r = IT. Similar right triangles give OD/IT = OP/IP = R²/(R² − OI²). Euler’s identity R² − OI² = 2Rr now gives OD = R/2. To recover the identity, extend AI to the arc midpoint W opposite A. Then IW = BW = 2R sin(A/2) and AI = r/sin(A/2), so the power product AI·IW is 2Rr."]
@view step_8 [layers=main,-aside,-bside,-both,secant,-match,-altitude,-ring,-products,axis,cyclic,feet,finish] [ask="OD = R/2 and D is the midpoint of XY. What is ∠XOY, and why does I give the same angle?"] [note="The right triangle ODX gives ∠DOX = 60°, so the central angle XOY is 120°. The points O,I are on the same side of XY because I lies between O and P. On the circle through O,I,X,Y they therefore see XY under the same angle, giving ∠XIY = 120°. This works for either tangent from P."]
# Reflected excentres and an incircle tangent

A = (-3.5, 8)
B = (-4, 0)
C = (4, 0)
abc = polygon(A, B, C)
I = incenter(A, B, C)
O = circumcenter(A, B, C) [label_angle=165, label_dist=11]
I_A = excenter(A, B, C) [label="J", layers=aside]
I_B = excenter(B, C, A) [label="K", layers=bside]
I_A' = reflect(I_A, line(B, C)) [label="J′", layers=aside]
I_B' = reflect(I_B, line(A, C)) [label="K′", layers=bside]
l_A = reflect(line(A, I_A'), line(A, I)) [color=teal, layers=aside,both]
l_B = reflect(line(B, I_B'), line(B, I)) [color=blue, layers=both]
P = intersect(l_A, l_B) [layers=both,axis]
s_1 = segment(I_A, I_A') [color=gray, dash=dashed, layers=aside]
s_2 = segment(I_B, I_B') [color=gray, dash=dashed, layers=bside]
s_3 = segment(A, I_A') [color=gray, dash=dashed, layers=aside]
s_4 = segment(B, I_B') [color=gray, dash=dashed, layers=bside]
v = incircle(A, B, C) [color=gray]
w = circumcircle(A, B, C) [color=gray]
m = tangent_from(P, v, orient(+)) [color=purple, layers=secant]
X = intersect(m, w, along(+)) [layers=secant]
Y = intersect(m, w, other(X)) [layers=secant]
s_5 = segment(X, I) [color=purple, layers=finish]
s_6 = segment(I, Y) [color=purple, layers=finish]

aj = segment(A, I_A) [color=orange, layers=match]
bi = segment(B, I) [color=teal, layers=match]
cj = segment(C, I_A) [color=teal, layers=match]

U = reflect(A, line(B, C)) [color=purple, layers=altitude]
au = segment(A, U) [color=purple, layers=altitude]
ao = segment(A, O) [color=purple, layers=altitude]
ai = segment(A, I) [color=orange, layers=altitude]

inner = circumcircle(A, U, I_A) [color=orange, layers=ring]
L = reflect(homothety(I_A', A, dist(A, B)*dist(A, C)/(dist(A, I_A')*dist(A, I_A'))), line(A, I)) [color=purple, layers=ring]
ol = segment(O, L) [color=purple, layers=ring]

uj = segment(U, I_A) [color=blue, layers=products]
ujp = segment(U, I_A') [color=teal, layers=products]
ajj = segment(A, I_A) [color=teal, layers=products]

op = segment(O, P) [color=orange, layers=axis]

target = circumcircle(O, I, X) [color=teal, layers=cyclic]

D = foot(O, m) [color=orange, label_angle=125, label_dist=6, layers=feet]
T = foot(I, m) [color=purple, layers=feet]
od = segment(O, D) [color=orange, layers=feet]
it = segment(I, T) [color=purple, layers=feet]
ox = segment(O, X) [color=orange, layers=feet]
oy = segment(O, Y) [color=orange, layers=feet]

m_XIY = mark_angle(X, I, Y) [color=purple, layers=finish]
