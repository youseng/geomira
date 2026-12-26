@version 2
@writeup "## CMO 2016 P5\n\nFor any given convex quadrilateral $ABCD$ in the plane, prove that there exists a square $A'B'C'D'$ (whose vertices may be labelled clockwise or counterclockwise) such that $A'\\ne A$, $B'\\ne B$, $C'\\ne C$, $D'\\ne D$, and the lines $AA',BB',CC',DD'$ are concurrent.\n"
@title "CMO 2016 P5 · Let the centre of concurrence be a vertex"
@layer paper [visible=true]
@layer rays [visible=false]
@layer rotated [visible=false]
@layer square [visible=false]
@layer joins [visible=false]
@layer rect [visible=false]
@layer centreLine [visible=false]
@layer construction [visible=false]
@layer example [visible=false]
@view read [layers=main,paper,-rays,-rotated,-square,-joins,-rect,-centreLine,-construction,-example] [ask="Does the centre have to lie inside the quadrilateral? Which choice would automatically settle one of the four lines?"] [note="It can be A itself. Then B′, C′ and D′ need only lie on AB, AC and AD. First relabel cyclically so that ∠BAD is not right, if possible. We will return to the rectangle separately."]
@view choose [layers=main,paper,rays,-rotated,-square,-joins,-rect,-centreLine,-construction,-example] [ask="Pick C′ on AC away from A. Where must a clockwise quarter-turn about C′ send B′?"] [note="It must land at D′. Rotate the entire line AB about C′ by −90°. We have turned a condition on two unknown points into one intersection of lines."]
@view turn [layers=main,paper,rays,rotated,-square,-joins,-rect,-centreLine,-construction,-example] [ask="Why is there exactly one possible D′? Can the square shrink to a single point?"] [note="The rotated line is perpendicular to AB and hence not parallel to AD. They meet at D′. Since C′ is not on AD, C′ differs from D′. Turn D′ back to B′ on AB and complete the square."]
@view complete [layers=main,paper,rays,rotated,square,-joins,-rect,-centreLine,-construction,-example] [ask="The fourth corner is now A′. Why can it never equal A in this case?"] [note="If A′ = A, the two nonzero adjacent sides A′B′ and A′D′ would lie on AB and AD, forcing a right angle. Thus AA′ is a line. It passes through A just like the three other joins."]
@view scale [layers=main,paper,rays,rotated,square,joins,-rect,-centreLine,-construction,-example] [ask="What if one of the new vertices equals its corresponding old vertex other than A?"] [note="Apply a positive homothety to the square about A. It keeps the four incidences. Each of B, C, D rules out at most one scale, even if a new corner is itself A. Avoid that finite list."]
@view rectangle [layers=main,-paper,-rays,-rotated,-square,-joins,rect,centreLine,-construction,-example] [ask="If all angles are right, set A = (−a,−b), B = (a,−b), C = (a,b), D = (−a,b). Try a centre P = (p,0) beyond the right edge."] [note="Choose a vertical line a distance h > 0 to the left of P. Its intersections with PA and PB are A′ and B′. Reflect them in the vertical through P to obtain D′ and C′. The reflection sends the two lines to PD and PC."]
@view spacing [layers=main,-paper,-rays,-rotated,-square,-joins,rect,centreLine,construction,-example] [ask="Our new rectangle has width 2h. Use similar triangles to find its height. Why does h drop out?"] [note="The depths below P are hb/(p+a) and hb/(p−a). Their difference is 2abh/(p²−a²). Asking for height 2h gives p² = a²+ab. The positive root is greater than a and is independent of h."]
@view verify [layers=main,-paper,-rays,-rotated,-square,-joins,rect,-centreLine,construction,example] [ask="Does this really work for a square as well? Which coincidences could still cause trouble?"] [note="The formula needs only a,b > 0, so a = b is allowed. With P fixed, varying h merely dilates our square about P. As before at most four scales need avoiding."]
@view recap [layers=main,paper,rays,rotated,square,joins,-rect,-centreLine,-construction,-example] [ask="Which steps were about direction and which were about distance? Where was the freedom in the statement used?"] [note="The nonright vertex made the rotated intersection possible. In the rectangle we chose the centre by matching an aspect ratio. In both cases the final free scale keeps all four joining lines defined."]
# A convex quadrilateral and a square with corresponding vertices
# Source: https://upload.xuanyan.ws/chinese-mathematical-olympiads.pdf#page=58
# 31st CMO, held in 2015. English translation from Chinese.

A = (-4, -2) [layers=paper]
B = (2.5, -3) [layers=paper]
C = (5, 1) [layers=paper]
D = (1, 4) [layers=paper]
p = polygon(A, B, C, D) [color=blue, width=2, layers=paper]

C' = divide(A, C, 3/5) [color=orange, layers=rays]
ac = segment(A, C) [color=orange, dash=dashed, layers=rays]
ab = line(A, B) [color=teal, dash=dashed, layers=rays]
ad = line(A, D) [color=teal, dash=dashed, layers=rays]

rot = line(rotate(A, C', -90), rotate(B, C', -90)) [color=purple, layers=rotated]
D' = intersect(rot, ad) [color=purple, layers=rotated]
cd = segment(C', D') [color=purple, width=2, layers=rotated]

B' = rotate(D', C', 90) [color=purple, layers=square]
A' = translate(B', C', D') [color=purple, layers=square]
sq = polygon(A', B', C', D') [color=purple, width=2, layers=square]

aa = line(A, A') [color=orange, dash=dashed, layers=joins]
ac2 = line(A, C) [color=orange, dash=dashed, layers=joins]

E = (-3, -2) [label="A", layers=rect]
F = (3, -2) [label="B", layers=rect]
G = (3, 2) [label="C", layers=rect]
H = (-3, 2) [label="D", layers=rect]
rec = polygon(E, F, G, H) [color=blue, layers=rect]
P = (sqrt(15), 0) [color=orange, label_angle=20, layers=rect]
centerAxis = line(P, (sqrt(15), 1)) [color=orange, dash=dashed, layers=rect]

sym = line(P, (0, 0)) [color=teal, dash=dashed, layers=centreLine]
pa = line(P, E) [color=purple, layers=centreLine]
pb = line(P, F) [color=purple, layers=centreLine]

vertical = parallel((sqrt(15)-2.3, 0), centerAxis) [color=teal, layers=construction]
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
