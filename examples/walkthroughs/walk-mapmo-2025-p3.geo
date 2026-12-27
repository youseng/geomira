@version 2
@writeup "## Malaysian APMO Camp Selection Test 2025 P3\n\nA fixed triangle $ABC$ is right angled at $A$, and $M$ is a fixed point inside the triangle such that $BM=BA$. Let $O$ be a point on line $BC$, and suppose the ray $OM$ beyond $M$ intersects the interior and exterior angle bisector of $\\angle ACM$ at $S$ and $T$ respectively.\n\nProve that there exist a fixed point $J$ such that circumcircles of triangles $JOM$ and $CST$ are always tangent, regardless of the choice of $O$.\n"
# Vary C and M between runs. Hold the triangle and M fixed while tracing O. Preserve the existing p slider for the lesson and check the selected arc.
@title "Malaysian APMO Camp Selection Test 2025 P3 · Inverting a diameter on the moving ray"
@layer diameter [visible=false]
@layer inverse [visible=false]
@layer distance [visible=false]
@layer compare [visible=false]
@layer height [visible=false]
@layer choose [visible=false]
@layer line [visible=false]
@layer finish [visible=false]
@view start [layers=main,-diameter,-inverse,-distance,-compare,-height,-choose,-line,-finish] [ask="S and T lie on the same ray from M. Why is ST a diameter of the teal circle? Which inversion at M swaps S and T?"] [note="The internal and external bisectors are perpendicular, so ∠SCT = 90° and the centre K is the midpoint of ST. Write s = MS, t = MT and o = MO. Invert at M with squared radius st. The circle with diameter ST is preserved because its centre is on the ray and the endpoints are exchanged."]
@view inverse [layers=main,diameter,inverse,-distance,-compare,-height,-choose,-line,-finish] [ask="Put s = MS, t = MT, o = MO. Then MO′ = st/o on the opposite ray. What must O′J′ do for tangency to the unchanged circle?"] [note="Inversion sends a circle through J,M,O to line J′O′. For tangency we need the sine of its angle with O′M to be KT/KO′. We have KT = half the absolute difference of t and s and KO′ = (s+t)/2 + st/o. Can this ratio be independent of O?"]
@view distances [layers=main,-diameter,-inverse,distance,-compare,-height,-choose,-line,-finish] [ask="Set b = MF, u = cos ∠FMS and q = sin ∠CMS. Which two distances from S are equal? Why is b/s−u one of ±q?"] [note="S on a bisector is equidistant from CA and CM. Its distance to CA is the absolute value of b−su by projection onto MF, and to CM it is sq. Therefore b/s−u = ±q. The same reasoning gives b/t−u = ±q. Since s and t differ, the two signs must be opposite."]
@view ratio [layers=main,diameter,inverse,distance,compare,-height,-choose,-line,-finish] [ask="We have 1/s + 1/t = 2u/b and the absolute difference is 2q/b. Why does KT/KO′ become oq/OG?"] [note="Divide both lengths by st. The numerator becomes q/b and the denominator u/b + 1/o. Thus KT/KO′ = oq/(b+ou). Because O lies on the opposite ray, its distance OG to CA is b+ou, positive since the reciprocal sum gives u > 0."]
@view fixed [layers=main,diameter,inverse,-distance,compare,-height,-choose,-line,-finish] [ask="By triangle MCO, oq = OC sin ∠MCB. Also OG = OC sin ∠ACB. Why is the ratio exactly sin ∠BMC?"] [note="Use areas in BMC to get sin ∠MCB = BM sin ∠BMC / BC. The right angle at A gives sin ∠ACB = BA/BC. Since BM = BA, the quotient is sin ∠BMC. Thus a fixed angle condition will suffice for every O."]
@view choose [layers=main,-diameter,-inverse,-distance,-compare,height,-choose,-line,-finish] [ask="Let H be the foot of M on BC. Can you choose J between H and C so that MH/MJ = sin ∠BMC? Why will O differ from J?"] [note="Area gives MJ = BM·CM/BC. This is below MC, since BM = BA < BC, and above MH, since M is strictly inside the circle of diameter BC and ∠BMC > 90°. Thus J exists uniquely on HC. Also C projects into segment ST on line OM by the diameter circle, so ∠CMO is obtuse. The foot H lies between C and O, keeping O away from J."]
@view line [layers=main,diameter,inverse,-distance,-compare,-height,-choose,line,-finish] [ask="The chosen MJ is BM·CM/BC. Inversion gives similar triangles MO′J′ and MJO. Why must the line O′J′ touch the teal circle?"] [note="The reciprocal lengths give MO′/MJ = MJ′/MO and the included angle at M is shared. Thus sin ∠MO′J′ = sin ∠MJO = MH/MJ = sin ∠BMC. Because K lies on ray O′M, the distance from K to O′J′ is KO′ sin ∠BMC = KT. This establishes tangency."]
@view finish [layers=main,diameter,-inverse,-distance,-compare,-height,choose,-line,finish] [ask="Invert back. Which point stayed fixed as O changed, even though the inversion radius changed?"] [note="The teal circle avoids M because both diameter endpoints are strictly beyond M. Inversion preserves tangency away from its centre and takes the line back to circle JMO. The radius we used for inversion may vary freely with O. The point J was chosen solely from the fixed triangle and M by the distance BM·CM/BC on HC."]
# A ray meeting the interior and exterior bisectors
# Source: https://artofproblemsolving.com/community/c4250311
# February 23, 2025. O can move along line BC.

A = (0, 0)
B = (8, 0)
C = on(perp(A, line(A, B)), 7/5)
bc = line(B, C) [color=gray, dash=dashed]
abc = polygon(A, B, C)
a = mark_right(B, A, C)
u = circle(B, A) [hidden]
U = intersect(u, segment(B, C), along(+)) [hidden]
V = arc_midpoint(u, A, U) [hidden]
M = on(arc(A,V,U), 137)
bm = segment(B, M)
ba = mark_segment(B, A)
m = mark_segment(B, M)
cm = segment(C, M)
p = param(36, 42, 40)
O = divide(B, C, p / 100)
r = ray(M, reflect(O, M)) [hidden]
S = intersect(r, bisector(A, C, M)) [label_angle=290, label_dist=9]
T = intersect(r, ext_bisector(A, C, M))
om = ray(O, M) [color=purple]
cs = segment(C, S) [color=blue]
ct = segment(C, T) [color=blue]
w = diameter_circle(S, T) [color=teal]

K = midpoint(S, T) [color=orange, layers=diameter]
kt = segment(K, T) [color=orange, width=2, layers=diameter]
kc = segment(K, C) [color=orange, layers=diameter]
cr = mark_right(S, C, T) [color=gray, layers=diameter]

O' = apply(inversion(circle(M, sqrt(dist(M,S)*dist(M,T)))), O) [color=purple, layers=inverse]
ko = segment(K, O') [color=purple, width=2, layers=inverse]

F = foot(M, line(A, C)) [color=blue, layers=distance]
ms = segment(M, S) [color=purple, width=2, layers=distance]
mf = segment(M, F) [color=blue, width=2, layers=distance]
ca = line(C, A) [color=gray, dash=dashed, layers=distance]

G = foot(O, line(A, C)) [color=teal, layers=compare]
og = segment(O, G) [color=teal, width=2, layers=compare]
mc = segment(M, C) [color=blue, width=2, layers=compare]

H = foot(M, bc) [color=teal, layers=height]
mh = segment(M, H) [color=teal, width=2, layers=height]
mbc = polygon(M, B, C) [color=orange, layers=height]

J = intersect(bc, circle(M, dist(M,B)*dist(M,C)/dist(B,C)), near(C)) [color=purple, layers=choose]
mj = segment(M, J) [color=purple, width=2, layers=choose]

J' = apply(inversion(circle(M, sqrt(dist(M,S)*dist(M,T)))), J) [color=purple, layers=line]
ij = line(O', J') [color=purple, width=2, layers=line]
ktouch = segment(K, foot(K, ij)) [color=orange, width=2, layers=line]

jmo = circumcircle(J, M, O) [color=purple, width=2, layers=finish]
