@version 2
@writeup "## Iran TST 2016 P10\n\nLet $ABC$ be a triangle with $CA \\neq CB$. Let $D$, $F$, and $G$ be the midpoints of the sides $AB$, $AC$, and $BC$ respectively. A circle $\\Gamma$ passing through $C$ and tangent to $AB$ at $D$ meets the segments $AF$ and $BG$ at $H$ and $I$, respectively. The points $H'$ and $I'$ are symmetric to $H$ and $I$ about $F$ and $G$, respectively. The line $H'I'$ meets $CD$ and $FG$ at $Q$ and $M$, respectively. The line $CM$ meets $\\Gamma$ again at $P$. Prove that $CQ = QP$.\n"
@title "Iran TST 2016 P10 · Use two centres with a common origin"
@layer rays [visible=false]
@layer centre [visible=false]
@layer centres [visible=false]
@layer median [visible=false]
@layer answer [visible=false]
@view read [layers=main,-rays,-centre,-centres,-median,-answer] [ask="Take C as origin. With k=AD², why are CH′·CA and CI′·CB both k?"] [note="By tangency and power at A, AH·AC=AD²=k. Reflection in F gives CH′=AH. Likewise CI′=BI and BI·BC=BD²=k. Thus H′ and I′ are the inverses of A and B in a circle about C."]
@view inverse [layers=main,rays,-centre,-centres,-median,-answer] [ask="Let V be the circumcentre of ABC. Why is the line H′I′ described by 2V·X=k?"] [note="The circumcircle has equation |X|²=2V·X because C is the origin. Since H′=kA/|A|² we have 2V·H′=k, and likewise for I′. This gives the line through those two distinct points."]
@view intercept [layers=main,rays,centre,-centres,-median,-answer] [ask="Put d=|D|². By the parallelogram law 2V·D=(|A|²+|B|²)/2=d+k. Which multiple of D gives Q?"] [note="As Q lies on CD and 2V·Q=k, we have Q=kD/(d+k). This tells us how to replace dot products with Q by dot products with D."]
@view goal [layers=main,-rays,-centre,centres,-median,-answer] [ask="Call the centre of Γ O. The target |P−Q|²=|Q|² reduces to P·(O−Q)=0. Why may we replace P by M?"] [note="Expanding requires |P|²=2P·Q. Since P lies on Γ through C we have |P|²=2P·O. The vectors M and P are proportional because CM passes through P. Hence we need only compare O·M with Q·M."]
@view midpoint [layers=main,-rays,-centre,centres,median,-answer] [ask="The line FG passes through D/2 parallel to AB. Why does this imply (V−O)·M=k/4?"] [note="Both centres lie on the perpendicular bisector of AB, using tangency at D for O. Thus (V−O)·M=(V−O)·D/2. We have 2V·D=d+k and 2O·D=d since D lies on Γ, proving the formula. As V·M=k/2, it gives O·M=k/4."]
@view check [layers=main,-rays,-centre,centres,median,answer] [ask="Apply the same midpoint argument to D−O. What is D·M and why is CQ=QP?"] [note="We obtain (D−O)·M=(D−O)·D/2=d/4, so D·M=(d+k)/4. Hence Q·M=k/4=O·M. This proves the target, or geometrically that OQ is the perpendicular bisector of CP."]
# A circle tangent at a midpoint and two reflections
# Source: https://artofproblemsolving.com/community/c6h1268908p6622796

# Test 2, day 2, problem 4.

A = (-4, 0)
B = (4, 0)
C = (-1, 6.125)
abc = polygon(A, B, C)
D = midpoint(A, B)
F = midpoint(A, C)
G = midpoint(B, C)
O = intersect(perp(D, line(A, B)), perp_bisector(C, D)) [color=blue, layers=centres]
w = circle(O, D) [color=blue, label="Γ"]
H = intersect(line(A, C), w, other(C))
I = intersect(line(B, C), w, other(C))
H' = reflect(H, F)
I' = reflect(I, G) [label_angle=70, label_dist=12]
l = line(H', I') [color=teal]
fg = line(F, G) [color=gray]
cd = segment(C, D) [color=purple]
Q = intersect(l, line(C, D))
M = intersect(l, fg)
P = intersect(line(C, M), w, other(C))
cm = segment(C, M) [color=gray]
qp = segment(Q, P) [color=purple, layers=answer]

ch = segment(C, H') [color=orange, layers=rays]
ci = segment(C, I') [color=orange, layers=rays]
claim dist(C, H') = AH
claim dist(C, I') = BI

V = circumcenter(A, B, C) [color=teal, layers=centre]
big = circle(V, C) [color=gray, layers=centre]
cv = line(C, V) [color=teal, layers=centre]
claim perpendicular(cv, l)

axis = line(V, D) [color=teal, layers=centres]
op = segment(O, P) [color=blue, layers=centres]
od = segment(O, D) [color=blue, layers=centres]
claim on(O, axis)

L = midpoint(C, D) [color=orange, layers=median]
ml = segment(M, L) [color=orange, layers=median]
claim on(L, fg)
claim parallel(fg, line(A, B))

oq = line(O, Q) [color=orange, layers=answer]
claim perpendicular(oq, cm)
claim CQ = QP
