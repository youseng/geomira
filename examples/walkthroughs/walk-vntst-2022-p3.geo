@version 2
@writeup "## Vietnam TST 2022 P3\n\nLet $ABCD$ be a parallelogram with $I$ the intersection of its diagonals $AC$ and $BD$. Consider a point $G$ inside triangle $IAB$ such that $\\angle IAG=\\angle IBG\\ne 45^\\circ-\\dfrac{\\angle AIB}{4}$. Denote by $E$, $F$ the projections of $C$ on $AG$ and of $D$ on $BG$, respectively. The median from $E$ of triangle $BEF$ and the median from $F$ of triangle $AEF$ meet at $H$.\n\na) Prove that $AF$, $BE$ and $IH$ are concurrent. Denote their common point by $L$.\n\nb) Let $K$ be the intersection of the lines $CE$ and $DF$. Let $J$ be the circumcenter of triangle $LAB$, and let $M$, $N$ be the circumcenters of triangles $EIJ$, $FIJ$, respectively. Prove that $EM$, $FN$ and the line joining the circumcenters of triangles $GAB$, $KCD$ are concurrent.\n"
@title "Vietnam TST 2022 P3 · Pair a reflection with an inversion"
@layer part_a [visible=true]
@layer part_b [visible=false]
@layer core [visible=true]
@layer join [visible=false]
@layer invert [visible=false]
@layer centres [visible=false]
@layer align [visible=false]
@layer conclusion [visible=false]
@layer demo [visible=false]
@view read [layers=main,part_a,-part_b,core,-join,-invert,-centres,-align,-conclusion,-demo] [viewport=-4.2,4.5,14] [frame=370,380] [ask="Place I at zero. Let R reflect in the internal bisector. If A=au and B=bRu for unit u, why write E=av and F=bRv?"] [note="E is the foot from C, so it lies on the circle of diameter AC and IE=IA=a. Similarly IF=IB=b. Choose IA,IB at angles ±α. For the given deviation t, AG and BG have directions ±(α+t). Reflection in the perpendicular to AG through I takes A to E, giving v direction 180°+δ with δ=α+2t. Symmetry of directions gives F=bRv."]
@view meet [layers=main,part_a,-part_b,core,join,-invert,-centres,-align,-conclusion,-demo] [viewport=-4.2,4.5,14] [frame=370,380] [ask="For X on AF, det(X,au−bRv)=−ab det(u,Rv). Why does subtracting the condition on BE give the direction of IL?"] [note="Because det(u,Rv)=det(v,Ru), subtraction gives IL parallel to a(u−v)+bR(u−v). For H the two lines EU,FV use v and w=(u+v)/2 in place of u,v since U=bRw,V=aw. As v−w=(v−u)/2, IH has the same direction. This proves part a."]
@view invert [layers=main,-part_a,-part_b,core,-join,invert,-centres,-align,-conclusion,-demo] [viewport=-4.2,4.5,14] [frame=370,380] [ask="Why do I,B,E,G lie on a circle? What does inversion of power ab at I followed by R do to G?"] [note="Directed angles IEG and IBG both equal −t modulo 180°. Likewise I,A,F,G are cyclic. The transformation interchanges A,B and E,F, hence sends G to the intersection AF∩BE=L. It carries (GAB) to (LAB), since I lies outside the open triangle and G inside, so I,A,G,B cannot be cyclic."]
@view centres [layers=main,-part_a,part_b,core,-join,-invert,centres,-align,-conclusion,-demo] [viewport=-4.1,3.75,12.7] [frame=370,440] [ask="Let P,Q be the centres of (GAB),(KCD). Why are Q=−P and IJ parallel to R(IP)?"] [note="The directed angle CKD equals AGB since CK⊥AG and DK⊥BG. Thus −G lies on (KCD), giving Q=−P. Under inversion a circle missing I has image centre on the same line through I and its centre, as seen from its diameter on that line. Reflection then gives IJ parallel to R(IP)."]
@view direction [layers=main,-part_a,part_b,core,-join,-invert,-centres,align,-conclusion,-demo] [viewport=-4.1,3.75,12.7] [frame=370,440] [ask="Put β=α+t. Since ∠AGB=2β, what does the chord AB tell you about P? Compare R(P) with E−F."] [note="With D₉₀ a positive quarter-turn, 2P=A+B+cot(2β)D₉₀(A−B) by the signed distance from the centre to AB. Thus 2P sin(2β)=((a+b)sin δ,(a−b)cos δ). Since E−F=((b−a)cos δ,−(a+b)sin δ), we obtain IJ⊥EF."]
@view rotate [layers=main,-part_a,part_b,core,-join,-invert,-centres,align,-conclusion,-demo] [viewport=-4.1,3.75,12.7] [frame=370,440] [ask="Turn axes so J=(j,0), E=(x,y), F=(x,z). Can you find M and N using the perpendicular bisectors of IJ,IE,IF?"] [note="Equal distances give M=(j/2,(x²+y²−jx)/(2y)) and the same expression with z for N. Set d=x²−jx+yz. Solving EM,FN gives T=(x−j)(x²−yz,x(y+z))/d when d≠0. For instance the equation of EM is y(j−2x)(Y−y)=(x²−jx−y²)(X−x). Subtract its z version after dividing by y,z."]
@view product [layers=main,-part_a,part_b,core,-join,-invert,-centres,-align,conclusion,-demo] [viewport=-4.1,3.75,12.7] [frame=370,440] [ask="The vector (x²−yz,x(y+z)) is the complex product EF in these axes. Why does it point along IP? What if d=0?"] [note="Its direction relative to IJ is dir IE+dir IF−2dir IJ in the original frame. Since E,F have opposite arguments modulo 180° and IP reflects IJ, this is dir IP−dir IJ. So the three lines concur unless d=0. In that case the slope equations give parallel lines. If j=2x the two vertical lines coincide and the same incidence follows by continuity."]
@view counter [layers=main,-part_a,-part_b,-core,-join,-invert,-centres,-align,-conclusion,demo] [viewport=3.7,0,26] [frame=410,270] [ask="Take a=b=1, α=37.5°, t=15°. This avoids the excluded 26.25°. What do the slopes show?"] [note="Here δ=67.5°, G=(sin t/sin β,0) lies inside IAB, and L=(sin β/sin t,0). The perpendicular bisector of AL gives j=2sin δ. Now x=−cos δ, y=−sin δ, z=sin δ. Thus d=cos(2δ)+sin(2δ)=0, and EM,FN and PQ are distinct horizontal lines. The diagram uses scale three. Part b requires a parallel exception or a point at infinity."]
# Two medians formed by projections in a parallelogram
# Source: https://nguyenvanlinh.wordpress.com/wp-content/uploads/2022/04/bai-3-tst-2022.pdf#page=1

# English translation of the Vietnamese text.

# In Layers, switch between part_a and part_b for the two figures.

# Part a uses BE, printed BC in the linked solutions. Compare
# https://artofproblemsolving.com/downloads/printable_post_collections/3034681
A = (-4, 0) [label_angle=250, label_dist=11, layers=core]
B = (4, 0) [layers=core]
D = (-11, 13.5) [layers=core]
C = translate(D, A, B) [layers=core]
abcd = polygon(A, B, C, D) [layers=core]
I = intersect(line(A, C), line(B, D)) [layers=core]
ac = segment(A, C) [color=gray, dash=dashed, layers=core]
bd = segment(B, D) [color=gray, dash=dashed, layers=core]
t = param(22, 28, 26)
G = intersect(rotate(ray(A, I), A, -t), rotate(ray(B, I), B, t)) [label_angle=310, label_dist=12, layers=core]
E = foot(C, line(A, G)) [layers=core]
F = foot(D, line(B, G)) [layers=core]
ae = segment(A, E) [color=blue, layers=core]
bf = segment(B, F) [color=teal, layers=core]
ce = segment(C, E) [color=blue, layers=core]
df = segment(D, F) [color=teal, layers=core]
U = midpoint(B, F) [label_angle=210, label_dist=10, layers=part_a]
V = midpoint(A, E) [label_angle=340, label_dist=10, layers=part_a]
eu = line(E, U) [color=blue, layers=part_a]
fv = line(F, V) [color=teal, layers=part_a]
H = intersect(eu, fv) [label_angle=50, label_dist=11, layers=part_a]
L = intersect(line(A, F), line(B, E)) [layers=core]
fl = segment(F, L) [color=gray, layers=core]
el = segment(E, L) [color=gray, layers=core]
ih = line(I, H) [color=purple, layers=join]
K = intersect(line(C, E), line(D, F)) [layers=part_b]
ke = segment(K, E) [color=blue, layers=part_b]
kf = segment(K, F) [color=teal, layers=part_b]
J = circumcenter(L, A, B) [layers=part_b]
M = circumcenter(E, I, J) [layers=part_b]
N = circumcenter(F, I, J) [layers=part_b]
P = circumcenter(G, A, B) [color=purple, layers=part_b]
Q = circumcenter(K, C, D) [color=purple, layers=part_b]
em = line(E, M) [color=blue, layers=part_b]
fn = line(F, N) [color=teal, layers=part_b]
pq = line(P, Q) [color=purple, layers=part_b]
T = intersect(em, fn) [color=purple, layers=conclusion]

W0 = (3, 0) [hidden]

claim collinear(I, H, L)

eCircle = circumcircle(I, E, B) [color=blue, layers=invert]
fCircle = circumcircle(I, F, A) [color=teal, layers=invert]
claim on(G, eCircle)
claim on(G, fCircle)

g1 = reflect(G, I) [color=orange, label="G′", label_angle=100, label_dist=10, layers=centres]
qCircle = circle(Q, K) [color=teal, layers=centres]
pCircle = circle(P, G) [color=blue, layers=centres]
claim on(g1, qCircle)
claim IP = IQ

ef = segment(E, F) [color=orange, layers=align]
ij = line(I, J) [color=orange, layers=align]
claim perpendicular(ij, ef)

claim on(T, pq)

I0 = (0, 0) [label="I", label_angle=150, label_dist=12, layers=demo]
A0 = rotate(W0, I0, 37.5) [label="A", label_angle=175, label_dist=10, layers=demo]
B0 = rotate(W0, I0, -37.5) [label="B", label_angle=175, label_dist=10, layers=demo]
G0 = intersect(rotate(line(A0, I0), A0, 15), rotate(line(B0, I0), B0, -15)) [label="G", label_angle=315, label_dist=12, layers=demo]
E0 = foot(reflect(A0, I0), line(A0, G0)) [label="E", layers=demo]
F0 = foot(reflect(B0, I0), line(B0, G0)) [label="F", layers=demo]
L0 = intersect(line(A0, F0), line(B0, E0)) [label="L", layers=demo]
J0 = circumcenter(A0, B0, L0) [label="J", layers=demo]
M0 = circumcenter(E0, I0, J0) [label="M", label_angle=315, label_dist=11, layers=demo]
N0 = circumcenter(F0, I0, J0) [label="N", label_angle=45, label_dist=11, layers=demo]
sample = polygon(A0, I0, B0) [layers=demo]
ae0 = segment(A0, E0) [layers=demo]
bf0 = segment(B0, F0) [layers=demo]
em0 = line(E0, M0) [color=blue, layers=demo]
fn0 = line(F0, N0) [color=teal, layers=demo]
pq0 = line(I0, circumcenter(A0, B0, G0)) [color=purple, layers=demo]
claim parallel(em0, fn0)
claim parallel(em0, pq0)
