@version 2
@writeup "## BMO 2025 P2\n\nLet $\\triangle ABC$ be an acute-angled triangle with orthocentre $H$ and let $D$ be an arbitrary interior point on side $BC$. Suppose $E$ and $F$ are points on the segments $AB$ and $AC$ respectively such that the quadrilaterals $ABDF$ and $ACDE$ are cyclic, and let $BF$ and $CE$ intersect at $P$. Let $L$ be the point of line $HA$ such that $LC$ is tangent to the circumcircle of triangle $\\triangle PBC$ at point $C$. Let lines $BH$ and $CP$ intersect at $X$. Prove that $D, L$ and $X$ are collinear.\n"
@title "BMO 2025 P2 · Find the fixed circle through P"
@layer reflected [visible=false]
@layer normal [visible=false]
@layer rays [visible=false]
@layer height [visible=false]
@layer answer [visible=false]
@view start [layers=main,-reflected,-normal,-rays,-height,-answer] [ask="Measure directed angles modulo 180°. Split the angle from BF to CE by inserting CA and BA. What cancels?"] [note="From the two given circles, ∠BFA = ∠BDA and ∠AEC = ∠ADC. Thus ∠BPC = ∠BFA+∠CAB+∠AEC = ∠CAB, because DB and DC are collinear. This converts a condition on a moving P into one on a fixed circle."]
@view mirror [layers=main,reflected,-normal,-rays,-height,-answer] [ask="Reflect A in BC to A′. How does ∠BPC = ∠CAB identify the circle through P,B,C?"] [note="Reflection reverses orientation, so ∠BA′C = −∠BAC = ∠CAB. Hence A′,P,B,C are cyclic. Both the tangent at C and its intersection L with HA are therefore independent of D."]
@view tangent [layers=main,reflected,normal,-rays,-height,-answer] [ask="Use B = (0,0), C = (1,0), A = (u,v), v positive. Put p = u²+v². What is the equation of (PBC) and the height of L?"] [note="Putting A′ = (u,−v) into x²+y²−x+ky = 0 gives k = (p−u)/v. At C the normal vector is (1,k), so the tangent is x−1+ky = 0. The altitude AH has x = u, hence L = (u,v(1−u)/(p−u)). Acuteness gives 0 < u < 1 and p > u."]
@view power [layers=main,-reflected,-normal,rays,-height,-answer] [ask="Let D = (d,0). Use power from B to locate E. Which equation does X = (x,y) satisfy on CE?"] [note="For (ACDE) we have BA·BE = BC·BD = d. Therefore E = (d/p)A. The line from C to E gives (p−du)y = dv(1−x). We have eliminated F and P entirely."]
@view slope [layers=main,-reflected,-normal,rays,height,-answer] [ask="The altitude BH gives x/y = v/(1−u). Substitute in the CE equation. What is (x−d)/y?"] [note="We get vd/y = p−du+dv²/(1−u) = p+d(p−u)/(1−u). Thus (x−d)/y = [v²−p(1−u)−d(p−u)]/[v(1−u)] = (u−d)(p−u)/[v(1−u)]. This is the horizontal displacement per unit rise from D to L."]
@view finish [layers=main,-reflected,-normal,-rays,height,answer] [ask="So D,X,L lie on one line. Why did we divide by the vertical displacement instead of the horizontal one?"] [note="For 0 < d < 1, X cannot be on BC, since BH and CE meet BC at different vertices. Hence y ≠ 0. The ratio also covers d = u, where the line DL is vertical and its usual slope would be undefined."]
# A variable point on the base and the tangent at C

A = (-2.7, 6.9)
B = (-4, 0)
C = (4, 0)
abc = polygon(A, B, C)
H = orthocenter(A, B, C)
D = on(segment(B, C), 43/100) [label_angle=240, label_dist=10]
u = circumcircle(A, B, D) [color=gray]
v = circumcircle(A, C, D) [color=gray]
E = intersect(v, line(A, B), other(A))
F = intersect(u, line(A, C), other(A))
b = segment(B, F)
c = segment(C, E)
P = intersect(b, c)
ω = circumcircle(P, B, C) [color=blue]
O = circumcenter(P, B, C) [hidden]
L = intersect(line(H, A), perp(C, line(O, C)))
t = segment(C, L) [color=teal]
a = segment(H, L) [color=purple]
X = intersect(line(B, H), line(C, P))
x = segment(B, X) [color=purple]

A' = reflect(A, line(B, C)) [color=orange, layers=reflected]
connect = segment(A, A') [color=orange, dash=dashed, layers=reflected]
ca = segment(C, A') [color=orange, layers=reflected]
ba = segment(B, A') [color=orange, layers=reflected]

J = circumcenter(P, B, C) [color=teal, layers=normal]
jc = segment(J, C) [color=teal, layers=normal]
r = mark_right(J, C, L) [color=teal, layers=normal]

be = segment(B, E) [color=orange, width=2, layers=rays]
bd = segment(B, D) [color=orange, width=2, layers=rays]
ce = line(C, E) [color=teal, layers=rays]

hx = line(B, H) [color=purple, layers=height]
ha = line(H, A) [color=gray, dash=dashed, layers=height]

dx = line(D, X) [color=orange, width=2, layers=answer]
