@version 2
@writeup "## CMO 2016 P5\n\nFor any given convex quadrilateral $ABCD$ in the plane, prove that there exists a square $A'B'C'D'$ (whose vertices may be labelled clockwise or counterclockwise) such that $A'\\ne A$, $B'\\ne B$, $C'\\ne C$, $D'\\ne D$, and the lines $AA',BB',CC',DD'$ are concurrent.\n"
@title "CMO 2016 P5 · Let the centre of concurrence be a vertex"
@layer rectControls [visible=false]
@layer quadControls [visible=false]
@layer paper [visible=true]
@layer rays [visible=false]
@layer rotated [visible=false]
@layer square [visible=false]
@layer joins [visible=false]
@layer rect [visible=false]
@layer centreLine [visible=false]
@layer construction [visible=false]
@layer example [visible=false]
@view read [layers=main,paper,-rays,-rotated,-square,-joins,-rect,-centreLine,-construction,-example] [ask="Does the centre have to lie inside the quadrilateral? Which choice would automatically settle one of the four lines?"] [note="It can be A itself. Then B′, C′ and D′ need only lie on AB, AC and AD. For any nonrectangle the angle sum guarantees an acute vertex. Relabel it A. The proof also works at any nonright vertex. Show quadControls in the editor to move within the acute chart. We will return to rectangles separately."]
@view choose [layers=main,paper,rays,-rotated,-square,-joins,-rect,-centreLine,-construction,-example] [ask="Pick C′ on AC away from A. Where must a clockwise quarter-turn about C′ send B′?"] [note="It must land at D′. Rotate the entire line AB about C′ by −90°. We have turned a condition on two unknown points into one intersection of lines."]
@view turn [layers=main,paper,rays,rotated,-square,-joins,-rect,-centreLine,-construction,-example] [ask="Why is there exactly one possible D′? Can the square shrink to a single point?"] [note="The rotated line is perpendicular to AB and hence not parallel to AD. They meet at D′. Since C′ is not on AD, C′ differs from D′. Turn D′ back to B′ on AB and complete the square."]
@view complete [layers=main,paper,rays,rotated,square,-joins,-rect,-centreLine,-construction,-example] [ask="The fourth corner is now A′. Why can it never equal A in this case?"] [note="If A′ = A, the two nonzero adjacent sides A′B′ and A′D′ would lie on AB and AD, forcing a right angle. Thus AA′ is a line. It passes through A just like the three other joins."]
@view scale [layers=main,paper,rays,rotated,square,joins,-rect,-centreLine,-construction,-example] [ask="What if one of the new vertices equals its corresponding old vertex other than A?"] [note="Apply a positive homothety to the square about A. It keeps the four incidences. Each of B, C, D rules out at most one scale, even if a new corner is itself A. Avoid that finite list. For the drawing we start with C′ at C and measure the three ratios AB′/AB, AC′/AC and AD′/AD. Dilate by scale divided by their maximum. Since the scale slider is strictly between 0 and 1, all three new ratios are below 1."]
@view rectangle [layers=main,-paper,-rays,-rotated,-square,-joins,rect,centreLine,-construction,-example] [ask="If all angles are right, set A = (−a,−b), B = (a,−b), C = (a,b), D = (−a,b). Try a centre P = (p,0) beyond the right edge."] [note="Choose a vertical line a distance h > 0 to the left of P. Its intersections with PA and PB are A′ and B′. Reflect them in the vertical through P to obtain D′ and C′. The reflection sends the two lines to PD and PC."]
@view spacing [layers=main,-paper,-rays,-rotated,-square,-joins,rect,centreLine,construction,-example] [ask="Our new rectangle has width 2h. Use similar triangles to find its height. Why does h drop out?"] [note="The depths below P are hb/(p+a) and hb/(p−a). Their difference is 2abh/(p²−a²). Asking for height 2h gives p² = a²+ab. The positive root is greater than a and is independent of h."]
@view verify [layers=main,-paper,-rays,-rotated,-square,-joins,rect,-centreLine,construction,example] [ask="Does this really work for a square as well? Which coincidences could still cause trouble?"] [note="The formula needs only a,b > 0, so a = b is allowed. With P fixed, varying h merely dilates our square about P. As before at most four scales need avoiding. Show rectControls in the editor to vary b/a. The slider offset places the vertical inside the rectangle, avoiding all coincidences."]
@view recap [layers=main,paper,rays,rotated,square,joins,-rect,-centreLine,-construction,-example] [ask="Which steps were about direction and which were about distance? Where was the freedom in the statement used?"] [note="The nonright vertex made the rotated intersection possible. In the rectangle we chose the centre by matching an aspect ratio. In both cases the final free scale keeps all four joining lines defined."]
# A convex quadrilateral and a square with corresponding vertices
# Source: https://upload.xuanyan.ws/chinese-mathematical-olympiads.pdf#page=58
# 31st CMO, held in 2015. English translation from Chinese.

# The four horizontal controls independently set two positive components of
# AD and the crossing point and extension factor of AC past BD.
X_1 = on(line((-7, 3), (-6, 3)), -18693/36676) [color=blue, label="D along AB", label_angle=90, label_dist=12, layers=quadControls]
alongAB = tan(angle((-8, 4), (-7, 4), X_1)/2)
X_2 = on(line((-7, 1), (-6, 1)), 1047/60896) [color=blue, label="D across AB", label_angle=90, label_dist=12, layers=quadControls]
acrossAB = tan(angle((-8, 2), (-7, 2), X_2)/2)
X_3 = on(line((-7, -1), (-6, -1)), -315/988) [color=blue, label="BD cut", label_angle=90, label_dist=12, layers=quadControls]
cut = tan(angle((-8, 0), (-7, 0), X_3)/2)
X_4 = on(line((-7, -3), (-6, -3)), -5535/8272) [color=blue, label="C depth", label_angle=90, label_dist=12, layers=quadControls]
beyond = tan(angle((-8, -2), (-7, -2), X_4)/2)
A = midpoint((-4, -3), (-4, -1)) [layers=paper]
B = translate(A, (0, 0), (6.5, -1)) [layers=paper]
D = translate(divide(A, B, alongAB), A, divide(A, rotate(B, A, 90), acrossAB)) [layers=paper]
C = divide(A, divide(B, D, cut/(1+cut)), 1+beyond) [layers=paper]
p = polygon(A, B, C, D) [color=blue, width=2, layers=paper]

# Scale one trial square to avoid all three named coincidences.
D_0 = intersect(rotate(line(A, B), C, -90), line(A, D)) [hidden]
B_0 = rotate(D_0, C, 90) [hidden]
rb = dist(A, B_0)/dist(A, B)
rd = dist(A, D_0)/dist(A, D)
m = (rb + rd + dist((rb, 0), (rd, 0)))/2
largest = (1 + m + dist((1, 0), (m, 0)))/2
scale = param(1/10, 9/10, 162/265)
C' = divide(A, C, scale/largest) [color=orange, layers=rays]
ac = segment(A, C) [color=orange, dash=dashed, layers=rays]
ab = line(A, B) [color=teal, dash=dashed, layers=rays]
ad = line(A, D) [color=teal, dash=dashed, layers=rays]

rot = rotate(ab, C', -90) [color=purple, layers=rotated]
D' = intersect(rot, ad) [color=purple, layers=rotated]
cd = segment(C', D') [color=purple, width=2, layers=rotated]

B' = rotate(D', C', 90) [color=purple, layers=square]
A' = translate(B', C', D') [color=purple, layers=square]
sq = polygon(A', B', C', D') [color=purple, width=2, layers=square]

aa = line(A, A') [color=orange, dash=dashed, layers=joins]
ac2 = line(A, C) [color=orange, dash=dashed, layers=joins]

# A positive height-to-width ratio covers every rectangle up to similarity.
X_5 = on(line((-6, 0), (-5, 0)), -5/12) [color=blue, label="b/a", label_angle=90, label_dist=12, layers=rectControls]
aspect = tan(angle((-7, 1), (-6, 1), X_5)/2)
a = 3
b = a*aspect
offset = param(-19/20, 19/20, 0.5243277820686112)
E = (-a, -b) [label="A", layers=rect]
F = (a, -b) [label="B", layers=rect]
G = (a, b) [label="C", layers=rect]
H = (-a, b) [label="D", layers=rect]
rec = polygon(E, F, G, H) [color=blue, layers=rect]
P = (sqrt(a*a+a*b), 0) [color=orange, label_angle=43, label_dist=12, layers=rect]
centerAxis = perp(P, line(E, F)) [color=orange, dash=dashed, layers=rect]

sym = line(P, (0, 0)) [color=teal, dash=dashed, layers=centreLine]
pa = line(P, E) [color=purple, layers=centreLine]
pb = line(P, F) [color=purple, layers=centreLine]

vertical = parallel((offset*a, 0), centerAxis) [color=teal, layers=construction]
U = intersect(line(P, E), vertical) [color=purple, label="A′", layers=construction]
V = intersect(line(P, F), vertical) [color=purple, label="B′", layers=construction]
W = reflect(V, centerAxis) [color=purple, label="C′", layers=construction]
Z = reflect(U, centerAxis) [color=purple, label="D′", layers=construction]
otherSquare = polygon(U, V, W, Z) [color=purple, width=2, layers=construction]

gc = line(P, G) [color=orange, layers=example]
hd = line(P, H) [color=orange, layers=example]
eb = line(P, E) [color=teal, layers=example]
fb = line(P, F) [color=teal, layers=example]

claim collinear(A, B, B')
claim collinear(A, D, D')
claim UV = VW
claim collinear(P, G, W)
claim collinear(P, H, Z)

claim collinear(A, C, C')
claim dist(A', B') = dist(B', C')
claim dist(B', C') = dist(C', D')
claim dist(C', D') = dist(D', A')
claim perpendicular(line(A', B'), line(B', C'))
claim VW = WZ
claim WZ = ZU
claim perpendicular(line(U, V), line(V, W))
claim collinear(P, E, U)
claim collinear(P, F, V)
