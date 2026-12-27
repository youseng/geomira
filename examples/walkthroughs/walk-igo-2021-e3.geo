@version 2
@writeup "## IGO 2021 Elementary P3\n\nAs shown in the following figure, a heart is a shape consist of three semicircles with diameters $AB$, $BC$ and $AC$ such that $B$ is midpoint of the segment $AC$. A heart $\\omega$ is given. Call a pair $(P, P')$ bisector if $P$ and $P'$ lie on $\\omega$ and bisect its perimeter. Let $(P, P')$ and $(Q,Q')$ be bisector pairs. Tangents at points $P, P', Q$, and $Q'$ to $\\omega$ construct a convex quadrilateral $XYZT$. If the quadrilateral $XYZT$ is inscribed in a circle, find the angle between lines $PP'$ and $QQ'$.\n"
# Explore with P. Keep the indicated order, incidences and nondegenerate cuts. Reset to the opening for the prompts.
@title "IGO 2021 Elementary P3 · Turning arc lengths into tangent directions"
@layer left [visible=false]
@layer right [visible=false]
@layer join [visible=false]
@layer opp [visible=false]
@layer cyclic [visible=false]
@layer lines [visible=false]
@layer finish [visible=false]
@view start [layers=main,-left,-right,-join,-opp,-cyclic,-lines,-finish] [ask="Choose P,Q on the large arc, relabelling within pairs. Compare its length with both small arcs together. Which arcs must match?"] [note="The large arc has length π·AB. Each small one has half that length. Thus each bisector joins the large arc to the upper path, allowing endpoints. Measure clockwise from BC to BP by θ between 0° and 180°. Travelling from C to P and from A along the upper path to P′ covers equal lengths, since A and C are already a half-perimeter apart."]
@view lengths [layers=main,left,-right,-join,-opp,-cyclic,-lines,-finish] [ask="For θ = ∠CBP below 90°, arcs CP and AP′ have equal lengths. D bisects AB. What is ∠ADP′? Where is BP′?"] [note="Half the radius means twice the central angle, so ∠ADP′ = 2θ. By the inscribed angle theorem ∠ABP′ = θ. Thus BP′ points opposite BP. For θ above 90° use the equal arcs from A to P and C to P′ instead. They give ∠CBP′ = 180° − θ and again P,B,P′ are aligned. At 90° the partner is B itself."]
@view directions [layers=main,left,right,join,-opp,-cyclic,-lines,-finish] [ask="PP′ and QQ′ pass through B. If BP points at −θ from BC, what are the directions of the two tangents modulo 180°?"] [note="The lower tangent has direction 90° − θ. At P′ the small radius points at 180° − 2θ on the left arc, or 360° − 2θ on the right. Either way the upper tangent has direction 90° − 2θ. The vertical tangent at B also fits this rule. Write φ for the corresponding parameter of Q."]
@view opposites [layers=main,-left,-right,join,opp,cyclic,-lines,-finish] [ask="Use φ = ∠CBQ similarly. For a cyclic quadrilateral with side directions a,b,c,d, why is a+c = b+d modulo 180°?"] [note="The turns b−a and d−c at opposite vertices are supplementary for a convex cyclic quadrilateral, so their sum vanishes modulo 180°. Thus the two sums of opposite side directions agree. As drawn, the two tangents of each bisector occupy opposite sides."]
@view pairings [layers=main,-left,-right,-join,opp,-cyclic,-lines,-finish] [ask="Could opposite sides correspond to P and Q′, or to P and Q, instead of the two partners? Use the direction sums."] [note="Pairing P with Q′ gives θ+2φ = φ+2θ modulo 180°, forcing the same bisector pair. Pairing P with Q gives θ+φ = 2θ+2φ modulo 180°, so distinct pairs require θ+φ = 180°. Vertical reflection would exchange both pairs of opposite sides, hence preserve the polygon but fix no side or vertex. This is impossible. The mirror meets the boundary of a symmetric convex polygon at fixed points, each a vertex or on a side mapped to itself."]
@view sum [layers=main,-left,-right,join,opp,-cyclic,lines,-finish] [ask="Opposite sides belong to partners. Their direction sums give 3θ = 3φ modulo 180°. Which absolute differences are possible?"] [note="The two parameters differ by a multiple of 60°. A difference of 0° repeats a pair, and 180° gives the same pair A,C in reverse. That leaves 60° and 120° for the angle between the two lower radii. Take the smaller angle between the full lines."]
@view finish [layers=main,-left,-right,join,-opp,-cyclic,-lines,finish] [ask="In both cases the line angle is 60°. Can the configuration occur? Try the symmetric parameters 30° and 150°."] [note="Take B as origin and C = (2,0). The two lower tangents have equations ±√3x−y = 4 and the upper ones ±x+√3y = 3. Their inner region is a convex quadrilateral with top and bottom (0,√3) and (0,−4). At each lateral corner the two normals are perpendicular. Its opposite right angles ensure cyclicity. Thus the angle 60° is attained."]
# Perimeter bisectors of a heart made from three semicircles

A = (-2, 0)
C = (2, 0) [label_angle=145, label_dist=11]
B = midpoint(A, C) [label_angle=272, label_dist=11]
D = midpoint(A, B) [layers=left]
E = midpoint(B, C) [layers=right]
ac = segment(A, C) [color=gray, dash=dashed]
u = arc(A, rotate(B, D, 90), B) [color=purple, width=2]
v = arc(B, rotate(C, E, 90), C) [color=purple, width=2]
ω = arc(A, rotate(C, B, -90), C) [color=purple, width=2, label="ω"]
P = on(ω, 335)
Q = intersect(ω, circle(P, sqrt(3) * dist(A, B)), orient(-))
P' = intersect(u, line(P, B), other(B)) [label_angle=135, label_dist=11]
Q' = intersect(v, line(Q, B), other(B))
p = segment(P, P') [color=teal, layers=join]
q = segment(Q, Q') [color=teal, layers=join]
a = tangent(P', u) [hidden]
b = tangent(Q', v) [hidden]
c = tangent(P, ω) [hidden]
d = tangent(Q, ω) [hidden]
X = intersect(a, b)
Y = intersect(a, d)
Z = intersect(d, c)
T = intersect(c, b)
quad = polygon(X, Y, Z, T)
g = circumcircle(X, Y, Z) [color=blue]

dp = segment(D, P') [color=blue, width=2, layers=left]
ad = segment(A, D) [color=blue, width=2, layers=left]
bp = segment(B, P) [color=orange, width=2, layers=left]
small = mark_angle(P', D, A) [color=blue, layers=left]
large = mark_angle(P, B, C) [color=orange, layers=left]

eq = segment(E, Q') [color=teal, width=2, layers=right]
ec = segment(E, C) [color=teal, width=2, layers=right]
bq = segment(B, Q) [color=orange, width=2, layers=right]

xy = segment(X, Y) [color=orange, width=3, layers=opp]
zt = segment(Z, T) [color=orange, width=3, layers=opp]
yz = segment(Y, Z) [color=teal, width=3, layers=opp]
tx = segment(T, X) [color=teal, width=3, layers=opp]

yx = mark_angle(X, Y, Z) [color=purple, layers=cyclic]
txa = mark_angle(Z, T, X) [color=purple, layers=cyclic]

pbq = mark_angle(P, B, Q) [color=orange, layers=lines]

acute = mark_angle(P', B, Q) [color=teal, layers=finish]
