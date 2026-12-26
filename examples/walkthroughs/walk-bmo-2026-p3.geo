@version 2
@writeup "## BMO 2026 P3\n\nLet $ABCD$ be a parallelogram with $\\angle DAB < 90^\\circ$ and $AB < AD$. Let $H$ be the orthocentre of $\\triangle BCD$ and $H'$ be the reflection of $H$ over line $BD$. Line $AH$ intersects the lines $BD, CD$ and $BC$ at $E, F$ and $G$ respectively. Prove that the circumcircles of $\\triangle HEH'$ and $\\triangle CFG$ are tangent.\n"
@title "BMO 2026 P3 · Invert at the diagonal crossing"
@layer diameter [visible=false]
@layer axis [visible=false]
@layer chord [visible=false]
@layer right [visible=false]
@layer contact [visible=false]
@view start [layers=main,-diameter,-axis,-chord,-right,-contact] [ask="Why is AH a diameter of (ABDH)? Which symmetry of (HEH′) singles out BD?"] [note="BH ⟂ CD and DH ⟂ BC, so BH ⟂ AB and DH ⟂ AD. Thus A,B,D,H lie on the circle of diameter AH. Reflection in BD fixes E and swaps H,H′. Hence (HEH′) has its center on BD. This suggests inversion centered at E."]
@view product [layers=main,diameter,-axis,-chord,-right,-contact] [ask="Use vectors from E, writing A = aH and D = rB. Express F and G as multiples of A."] [note="The line through D parallel to AB contains D+r(A−B) = rA, which lies on AH. Thus F = rA. Similarly G = A/r. All factors here are signed. In particular F and G lie on one ray from E and EF·EG = EA²."]
@view inverse [layers=main,-diameter,axis,-chord,-right,-contact] [ask="Invert about E with power EA². Why does (CFG) stay fixed while (HEH′) becomes a line through J = a²H?"] [note="The inversion swaps F,G. Since E has power EF·EG in (CFG), that circle is invariant. The circle (HEH′) passes through E, with tangent there perpendicular to BD. Its image is therefore the parallel to that tangent through the inverse J of H. We want contact with this line."]
@view candidate [layers=main,-diameter,axis,chord,-right,-contact] [ask="Seek an antipode T of C on (CFG), so that CT ∥ BD. Try T = a(B+D−H). Why is CT parallel to BD?"] [note="The parallelogram gives C = B+D−A. Hence T−C = (a−1)(B+D), parallel to BD. Here B+D ≠ 0 since otherwise E bisects BD. The center of (ABDH) cannot be E since ∠DAB is acute. Thus AH would be the perpendicular bisector of BD, contradicting AB < AD."]
@view right [layers=main,-diameter,-axis,chord,right,-contact] [ask="Now T−F = a(1+r)(B−H). Find T−G similarly. Why is CT a diameter?"] [note="We have T−G = a(1+1/r)(D−H). Thus FT ∥ BH ⟂ CF and GT ∥ DH ⟂ CG. Both F and G lie on the circle with diameter CT. Its tangent at T is perpendicular to BD. We need only put T on the line through J."]
@view project [layers=main,diameter,axis,chord,-right,-contact] [ask="Project A+H onto BD. How does the diameter AH show that its projection is B+D?"] [note="The projection of the center (A+H)/2 onto the chord BD is its midpoint (B+D)/2. Therefore T−J = a[B+D−(A+H)] is perpendicular to BD. So T lies on the image line, and that line touches (CFG) there."]
@view finish [layers=main,-diameter,-axis,-chord,-right,contact] [ask="Which point of the original picture is the contact? Is it T itself or its image?"] [note="Invert T back about E with power EA² to obtain the common contact point W. Inversion preserves tangency away from its center. It fixes (CFG) as a set, so one must still invert the point of contact on that circle."]
# Three cuts of a parallelogram by the line AH

A = (0, 0)
B = (6, 0)
D = (3.6, 6.1)
C = translate(D, A, B)
q = polygon(A, B, C, D)
H = orthocenter(B, C, D)
H' = reflect(H, line(B, D)) [label_angle=115, label_dist=15]
p = segment(B, D) [color=gray]
h = segment(H, H') [color=gray, dash=dashed]
E = intersect(line(A, H), line(B, D)) [label_angle=335, label_dist=10]
F = intersect(line(A, H), line(C, D)) [label_angle=290, label_dist=9]
G = intersect(line(A, H), line(B, C))
l = segment(A, G) [color=purple]
s = segment(C, G)
u = circumcircle(H, E, H') [color=blue]
v = circumcircle(C, F, G) [color=teal]

diam = diameter_circle(A, H) [color=orange, layers=diameter]
bh = segment(B, H) [color=orange, layers=diameter]
dh = segment(D, H) [color=orange, layers=diameter]

J = homothety(H, E, dist(E,A)*dist(E,A)/(dist(E,H)*dist(E,H))) [color=blue, layers=axis]
inv = perp(J, line(B, D)) [color=blue, layers=axis]
ej = segment(E, J) [color=gray, dash=dashed, layers=axis]

T = reflect(C, center(v)) [color=orange, layers=chord]
ct = segment(C, T) [color=orange, width=2, layers=chord]

ft = segment(F, T) [color=orange, layers=right]
gt = segment(G, T) [color=orange, layers=right]
r1 = mark_right(C, F, T) [layers=right]
r2 = mark_right(C, G, T) [layers=right]

W = homothety(T, E, dist(E,A)*dist(E,A)/(dist(E,T)*dist(E,T))) [color=purple, layers=contact]
common = tangent(W, v) [color=purple, layers=contact]
