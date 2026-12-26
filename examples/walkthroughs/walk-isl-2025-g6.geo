@version 2
@writeup "## ISL 2025 G6\n\nLet $ABC$ be a triangle with $\\angle B>\\angle A>\\angle C$. Let $\\Omega$ be the circumcircle of triangle $ABC$. The lines tangent to $\\Omega$ at points $B$ and $C$ intersect at $P$. Lines $BP$ and $AC$ intersect at $E$. Lines $CP$ and $AB$ intersect at $F$. Let $D$ be the reflection of point $A$ in line $EF$. The circumcircles of triangles $DEB$ and $DFC$ intersect again at $Q\\ne D$. Lines $DP$ and $BC$ intersect at $Z$.\n\nProve that points $A,Z$ and $Q$ are collinear.\n"
@title "ISL 2025 G6 · Matching two projections onto EF"
@layer target [visible=true]
@layer tangent [visible=false]
@layer feet [visible=false]
@layer lines [visible=false]
@layer candidate [visible=false]
@layer power [visible=false]
@layer project [visible=false]
@layer finish [visible=false]
@view strategy [layers=main,target,-tangent,-feet,-lines,-candidate,-power,-project,-finish] [ask="P and D both project lines onto EF. Where does the tangent at A meet BC, and why is that point useful?"] [note="Call the intersection G. Pascal’s theorem for the inscribed hexagon A,A,B,B,C,C puts G,E,F on a line. Indeed the pairs of opposite sides are the tangent at A with BC, AB with the tangent at C, and the tangent at B with AC. Repeated vertices follow by taking limits in Pascal. G is now a common point of two projection lines. Use directed angles modulo 180° throughout."]
@view extend [layers=main,-target,tangent,feet,-lines,-candidate,-power,-project,-finish] [ask="G lies on EF. Put K = DE ∩ BC and L = DF ∩ BC. Which of the two circles through D and Q contains K? And L?"] [note="Reflection converts ∠KDF = ∠EDF to ∠FAE = ∠BAC. This equals ∠KCF by the tangent–chord theorem at C. Hence K lies on (DCF). Similarly ∠LDE = ∠EAF = ∠CAB = ∠LBE, so L lies on (DEB). We can now read angles at Q from points on BC."]
@view recover [layers=main,-target,tangent,feet,lines,-candidate,-power,-project,-finish] [ask="K lies on (DQCF) and L on (DQBE). Write ∠BQC as ∠QBL − ∠QCK. Where else does Q lie?"] [note="The subtraction cancels the direction of BC. Using the two circles, ∠QBL − ∠QCK = ∠QDL − ∠QDK = ∠KDL = ∠BAC. Therefore Q belongs to Ω. This brings the tangent at A into play."]
@view test [layers=main,-target,tangent,feet,lines,candidate,-power,-project,-finish] [ask="Q lies on Ω. Put X = AQ ∩ BC. Can you rewrite ∠GXQ = ∠CBQ − ∠AQB as an angle at D?"] [note="We have ∠CBQ = ∠LBQ = ∠LDQ from the circle through B,L,D,Q. The tangent at A gives ∠AQB = ∠GAB. Reflection in EF fixes G,F and sends A to D, so ∠GAB = ∠FDG. Since DL and DF coincide as lines, subtracting yields ∠GDQ. Thus G,X,Q,D are cyclic."]
@view power [layers=main,-target,tangent,feet,-lines,candidate,power,-project,-finish] [ask="G,X,Q,D are cyclic. At T = DQ ∩ BC, which three products equal the power TQ·TD?"] [note="Use signed products on each line. The circles through D and Q cut BC in G,X and B,L and C,K. Hence TG·TX = TB·TL = TC·TK = TQ·TD. Denote their common value by p. In signed coordinates on BC with origin T, the map t ↦ p/t interchanges each pair."]
@view ratio [layers=main,-target,tangent,feet,-lines,candidate,power,-project,-finish] [ask="Call the common product p. With T as origin, t ↦ p/t swaps G,X and B,L and C,K. What happens to the cross ratio c(G,X,B,C)?"] [note="Use c(U,V,W,S) = UW·VS/(US·VW) with directed lengths. Each difference of coordinates u,v gains a factor −p/(uv), which cancels in the quotient. Thus c(G,X,B,C) = c(X,G,L,K) = c(G,X,K,L), where the last equality swaps both pairs. E and F can be reached from B,C by projection from P or from K,L by projection from D."]
@view project [layers=main,-target,tangent,feet,-lines,candidate,-power,project,-finish] [ask="The cross ratios agree. Project G,X,B,C from P onto EF, and G,X,K,L from D. What follows for the images of X?"] [note="Central projection preserves a cross ratio. Indeed the sine law rewrites each difference as a product of two radial lengths and the sine of their angle divided by the altitude, and all radial factors cancel. We obtain c(G,U,E,F) = c(G,V,E,F), where U = PX ∩ EF and V = DX ∩ EF. With three points fixed this ratio determines the fourth, so U = V."]
@view finish [layers=main,target,tangent,-feet,-lines,-candidate,-power,-project,finish] [ask="PX and DX meet EF at the same point. Why is X = Z, and which parts of the construction can be omitted at the end?"] [note="The lines share X and the same point on EF, so P,D,X are collinear. Hence X = DP ∩ BC = Z. Thus A, Z and Q are collinear. The argument used distinct finite auxiliary points. For exceptional positions with the stated objects defined, take a limit from generic triangles. All auxiliary intersections are rational in the initial coordinates, so bad equalities after clearing denominators are polynomial conditions. The displayed case avoids them, hence their union has empty interior. The signed area stays zero by continuity."]
# Tangents and a reflection

A = (-4.28, 5.39)
B = (-4, 0) [label_angle=250, label_dist=10]
C = (4, 0)
abc = polygon(A, B, C)
Ω = circumcircle(A, B, C) [color=gray, label="Ω"]
P = intersect(tangent(B, Ω), tangent(C, Ω))
E = intersect(line(B, P), line(A, C))
F = intersect(line(C, P), line(A, B))
s_1 = segment(E, P) [color=gray]
s_2 = segment(F, C) [color=gray]
s_3 = segment(E, C) [color=gray]
s_4 = segment(F, B) [color=gray]
s_5 = segment(E, F) [color=purple]
D = reflect(A, line(E, F)) [label_angle=160, label_dist=9]
u = circumcircle(D, E, B) [color=blue]
v = circumcircle(D, F, C) [color=teal]
Q = intersect(u, v, other(D)) [label_angle=50, label_dist=9]
Z = intersect(line(D, P), line(B, C)) [layers=target]
s_6 = segment(Z, B) [color=gray]
s_7 = segment(D, P) [color=purple]

G = intersect(tangent(A, Ω), line(B, C)) [color=orange, label_angle=78, label_dist=9, layers=tangent]
ga = segment(G, A) [color=orange, width=2, layers=tangent]

K = intersect(line(D, E), line(B, C)) [color=teal, label_angle=226, label_dist=8, layers=feet]
L = intersect(line(D, F), line(B, C)) [color=blue, label_angle=270, label_dist=9, layers=feet]
axis = segment(K, B) [color=gray, layers=feet]
dk = segment(K, E) [color=orange, layers=feet]
df = segment(D, F) [color=orange, layers=feet]

qb = segment(Q, B) [color=purple, layers=lines]
qc = segment(Q, C) [color=purple, layers=lines]
qd = segment(Q, D) [color=purple, layers=lines]

X = intersect(line(A, Q), line(B, C)) [color=purple, label_angle=90, label_dist=9, layers=candidate]
xq = segment(X, Q) [color=purple, dash=dashed, layers=candidate]

T = intersect(line(D, Q), line(B, C)) [color=orange, layers=power]
tk = segment(T, K) [color=gray, layers=power]
tq = segment(T, Q) [color=orange, width=2, layers=power]
circleX = circle(D, X, G) [color=orange, dash=dashed, layers=power]

xp = segment(X, P) [color=orange, width=2, layers=project]
dx = segment(D, X) [color=orange, width=2, layers=project]
U = intersect(line(P, X), line(E, F)) [color=orange, label_angle=306, label_dist=8, layers=project]

zq = segment(Z, Q) [color=purple, width=2, layers=finish]
