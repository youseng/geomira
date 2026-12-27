@version 2
@writeup "## IGO 2021 Advanced P3\n\nConsider a triangle $ABC$ with altitudes $AD, BE$, and $CF$, and orthocenter $H$. Let the perpendicular line from $H$ to $EF$ intersects $EF, AB$ and $AC$ at $P, T$ and $L$, respectively. Point $K$ lies on the side $BC$ such that $BD=KC$. Let $\\omega$ be a circle that passes through $H$ and $P$, that is tangent to $AH$. Prove that circumcircle of triangle $ATL$ and $\\omega$ are tangent, and $KH$ passes through the tangency point.\n"
@title "IGO 2021 Advanced P3 · A diameter circle after signed inversion"
@layer first [visible=true]
@layer given [visible=true]
@layer pairs [visible=false]
@layer inverted [visible=false]
@layer images [visible=false]
@layer vertical [visible=false]
@layer shadows [visible=false]
@layer diameter [visible=false]
@layer finish [visible=false]
@view start [layers=main,first,given,-pairs,-inverted,-images,-vertical,-shadows,-diameter,-finish] [ask="Set H at the origin, A = (0,a), B = (b,d), C = (c,d). What common dot product follows from the altitudes?"] [note="BH ⟂ AC gives B·A = B·C. Similarly C·A = C·B. The common value is q = ad = bc+d². Thus AC has equation B·X = q and AB has equation C·X = q. Use signed inversion X ↦ qX/|X|², allowing a half-turn when q is negative. The construction needs a nonright triangle. For this argument assume D is between B and C, so the point on segment BC with CK = BD is the reflection of D across the midpoint of BC."]
@view swap [layers=main,first,-given,pairs,-inverted,-images,-vertical,-shadows,-diameter,-finish] [ask="Why does this inversion exchange A,D and also B,E and C,F? What are the images of AB and AC?"] [note="D = (0,d) and q = ad, so A goes to D. The foot of the origin on B·X = q is qB/|B|², exactly E. Similarly C goes to F. For X on AB, its image Y satisfies |Y|² = C·Y, the diameter circle HC. Similarly AC gives the diameter circle HB."]
@view foot [layers=main,-first,-given,-pairs,inverted,images,-vertical,-shadows,-diameter,-finish] [ask="EF becomes (HBC). Let V be the image of P. Why is HV a diameter?"] [note="The inversion fixes line HP as a set and preserves right angles. Thus HV meets (HBC) normally at V, giving a diameter. In particular V·B = |B|² and V·C = |C|². Subtract to find Vₓ = b+c, then Vᵧ = d−bc/d."]
@view vertical [layers=main,-first,-given,-pairs,inverted,-images,vertical,-shadows,-diameter,-finish] [ask="K = (b+c,d) has the same abscissa as V. Which line is the image of ω?"] [note="A circle through H becomes a line parallel to its tangent at H. Here that tangent is vertical and the image contains V. It therefore passes through K. To prove tangency we now seek a circle whose horizontal diameter ends at K."]
@view feet [layers=main,-first,-given,-pairs,inverted,images,-vertical,shadows,-diameter,-finish] [ask="T′ and L′ are the images of T and L. Why are they the projections of C and B onto HV?"] [note="T′ is on HV and the diameter circle HC, so CT′ ⟂ HV. Similarly BL′ ⟂ HV. In vectors, T′ = |C|² V/|V|² and L′ = |B|² V/|V|². Expanding (b+c)²+(d−bc/d)² gives |V|² = |B|²|C|²/d². Hence B·T′ = C·L′ = d²."]
@view circle [layers=main,-first,-given,-pairs,inverted,-images,vertical,shadows,diameter,-finish] [ask="Test X = T′ in (X−D)·(X−K) = 0. Why does L′ pass the same test?"] [note="Since D+K = B+C and D·K = d², the expression becomes |X|²−C·X−B·X+d². At T′ the first pair cancels by the diameter HC, and the last pair cancels by B·T′ = d². At L′ interchange B,C. Thus (DT′L′) is the circle of diameter DK, tangent at K to the vertical through V."]
@view finish [layers=main,first,given,-pairs,-inverted,-images,-vertical,-shadows,-diameter,finish] [ask="We have contact at K in the inverted figure. Where is the original contact point W?"] [note="The inversion takes D,T′,L′ back to A,T,L, and the vertical back to ω. It preserves tangency away from H. Therefore W is the inverse of K and lies on line HK. The sign of q chooses which ray of that line contains W. If an altitude may meet a side extension, try A = (−1,2), B = (0,0), C = (3,0). Then D = (−1,0), K = (2,0) but HW meets BC at (4,0), the reflection of D outside the segment. The circles touch at (11/29,−42/29)."]
# A perpendicular through the orthocenter and two tangent circles

B = (-4, 0)
C = (4, 0)
A = (-0.9, 5.7) [layers=first]
abc = polygon(A, B, C) [layers=first]
D = foot(A, line(B, C))
E = foot(B, line(A, C)) [layers=first]
F = foot(C, line(A, B)) [label_angle=270, label_dist=9, layers=first]
ad = segment(A, D) [color=gray, layers=first]
be = segment(B, E) [color=gray, layers=first]
cf = segment(C, F) [color=gray, layers=first]
H = orthocenter(A, B, C) [label_angle=240, label_dist=10]
ef = segment(E, F) [color=gray, layers=first]
P = foot(H, ef) [label_angle=25, label_dist=9, layers=first]
r = mark_right(F, P, H) [layers=first]
hp = line(H, P) [color=teal, layers=first]
T = intersect(hp, line(A, B)) [label_angle=135, label_dist=5, layers=first]
L = intersect(hp, line(A, C)) [layers=first]
al = segment(A, L) [layers=first]
K = intersect(segment(B, C), circle(C, dist(B, D)), near(B))
U = intersect(perp(H, ad), perp_bisector(H, P)) [hidden]
ω = circle(U, H) [color=blue, label="ω", label_angle=177, label_dist=56, layers=first]
u = circumcircle(A, T, L) [color=purple, layers=given]
kh = line(K, H) [layers=finish]
W = intersect(radical_axis(ω, u), line(U, center(u))) [label_angle=205, label_dist=8, layers=finish]

pair1 = line(H, E) [color=orange, layers=pairs]
pair2 = line(H, F) [color=orange, layers=pairs]

V = reflect(H, circumcenter(H, B, C)) [color=orange, layers=inverted]
target = circumcircle(H, B, C) [color=teal, layers=inverted]
hv = line(H, V) [color=orange, layers=inverted]
base = line(B, C) [color=gray, layers=inverted]
axis = line(H, D) [color=gray, dash=dashed, layers=inverted]

g1 = diameter_circle(H, C) [color=blue, layers=images]
g2 = diameter_circle(H, B) [color=blue, layers=images]

inv = parallel(V, line(H, D)) [color=blue, width=2, layers=vertical]

T' = foot(C, H, V) [color=purple, label_angle=250, label_dist=15, layers=shadows]
L' = foot(B, H, V) [color=purple, label_angle=50, label_dist=9, layers=shadows]
ct = segment(C, T') [color=purple, layers=shadows]
bl = segment(B, L') [color=purple, layers=shadows]

g3 = diameter_circle(D, K) [color=purple, width=2, layers=diameter]
dk = segment(D, K) [color=orange, layers=diameter]
