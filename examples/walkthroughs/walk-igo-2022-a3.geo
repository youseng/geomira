@version 2
@writeup "## IGO 2022 Advanced P3\n\nIn triangle $ABC$ $(\\angle A\\neq 90^\\circ)$, let $O$, $H$ be the circumcenter and the foot of the altitude from $A$ respectively. Suppose $M$, $N$ are midpoints of $BC$, $AH$ respectively. Let $D$ be the intersection of $AO$ and $BC$ and let $H'$ be the reflection of $H$ about $M$. Suppose that the circumcircle of $OH'D$ intersects the circumcircle of $BOC$ at $E$. Prove that $NO$ and $AE$ are concurrent on the circumcircle of $BOC$.\n"
@title "IGO 2022 Advanced P3 · Turn the target circle into a line"
@layer base [visible=false]
@layer images [visible=false]
@layer circle [visible=false]
@layer second [visible=false]
@layer auxiliary [visible=false]
@layer answer [visible=false]
@view start [layers=main,-base,-images,-circle,-second,-auxiliary,-answer] [ask="Two circles go through O, and one contains B and C. Where do they go under inversion with center O and radius OA?"] [note="Inversion fixes A,B,C. It sends (BOC) to line BC, while (OH′D) goes to the line through the images K,L of D,H′. So E goes to P = KL ∩ BC. The image of line AE is (OAP), while line ON stays put."]
@view inverse [layers=main,base,images,-circle,-second,-auxiliary,-answer] [ask="Let K,L,P be the images of D,H′,E. What angle at K would put H on (OKP)?"] [note="We want ∠OKP = ∠OHP modulo 180°. The inverse triangles OKL and OH′D are oppositely similar because OK·OD = OL·OH′. Thus ∠OKP = −∠OH′D. Reflection in OM sends H′ to H and preserves line BC, giving ∠OHP as required."]
@view power [layers=main,base,images,circle,-second,-auxiliary,-answer] [ask="H,O,K,P are cyclic. Evaluate the directed product DH·DP in terms of DO and the radius r = OA."] [note="Power gives DH·DP = DO·DK = DO²−r² since OD·OK = r² on one ray. This last difference is the power of D in the original circumcircle. The diameter through A now supplies a particularly useful secant."]
@view diameter [layers=main,base,-images,-circle,second,-auxiliary,-answer] [ask="Take A′ opposite A. DH·DP = DA·DA′ puts A,H,P,A′ on a circle. Which line in that figure is parallel to ON?"] [note="O bisects AA′ and N bisects AH. The midpoint theorem gives ON ∥ A′H. This explains the choice of the antipode. We now need the second intersection of (OAP) with BC to lie on precisely that parallel."]
@view angle [layers=main,base,-images,-circle,second,auxiliary,-answer] [ask="Let Q be the other intersection of (OAP) with BC. Follow ∠QOA first to P and then to A′."] [note="We get ∠QOA = ∠QPA = ∠HPA = ∠HA′A. Hence OQ ∥ A′H and O,Q,N are collinear. In a tangent case Q = P, read QP as the tangent BC in the same angle identity."]
@view finish [layers=main,base,-images,-circle,-second,auxiliary,answer] [ask="Q lies on BC, (OAP) and ON. Which three objects contain its inverse T?"] [note="The inverse belongs to (BOC), AE and ON, as required. The angle calculation was for distinct auxiliary points. The same incidence persists by continuity in any limiting configuration with the original circles, second intersection and lines defined."]
# Two circles through the circumcenter and two concurrent lines

B = (-4, 0)
C = (4, 0)
A = (-7.5, 4)
abc = polygon(A, B, C)
O = circumcenter(A, B, C)
H = foot(A, line(B, C)) [label_angle=240, label_dist=8]
ah = segment(A, H) [color=gray]
r = mark_right(A, H, B)
M = midpoint(B, C)
N = midpoint(A, H) [label_angle=165, label_dist=5]
D = intersect(line(A, O), line(B, C)) [label_angle=335, label_dist=13]
ao = segment(A, O) [color=gray]
H' = reflect(H, M) [label_angle=335, label_dist=5]
linebc = line(B, C) [color=gray, dash=dashed]
u = circumcircle(O, H', D) [color=teal]
v = circumcircle(B, O, C) [color=blue]
E = intersect(u, v, other(O))
a = line(A, E) [color=purple, layers=answer]
n = line(N, O) [color=purple, layers=answer]
T = intersect(a, n) [layers=answer]

P = homothety(E, O, dist(O,A)*dist(O,A)/(dist(O,E)*dist(O,E))) [color=teal, layers=base]
op = segment(O, P) [color=teal, dash=dashed, layers=base]

K = homothety(D, O, dist(O,A)*dist(O,A)/(dist(O,D)*dist(O,D))) [color=orange, layers=images]
L = homothety(H', O, dist(O,A)*dist(O,A)/(dist(O,H')*dist(O,H'))) [color=orange, label_angle=310, label_dist=5, layers=images]
kl = line(K, L) [color=orange, layers=images]
ok = segment(O, K) [color=orange, dash=dashed, layers=images]
ol = segment(O, L) [color=orange, dash=dashed, layers=images]

ohkp = circumcircle(O, K, H) [color=teal, layers=circle]
oh = segment(O, H) [color=teal, layers=circle]

A' = reflect(A, O) [color=blue, layers=second]
diam = segment(A, A') [color=blue, layers=second]
ap = circumcircle(A, A', H) [color=purple, layers=second]
ha = segment(H, A') [color=orange, layers=second]
no = segment(N, O) [color=orange, layers=second]

aux = circumcircle(O, A, P) [color=teal, layers=auxiliary]
Q = intersect(aux, line(B, C), other(P)) [color=teal, layers=auxiliary]
oq = segment(O, Q) [color=orange, layers=auxiliary]
pa = segment(P, A) [color=teal, layers=auxiliary]
