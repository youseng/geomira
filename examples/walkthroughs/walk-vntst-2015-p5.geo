@version 2
@writeup "## Vietnam TST 2015 P5\n\nLet $ABC$ be an acute triangle with a point $P$ inside the triangle such that $\\angle APB=\\angle APC=\\alpha$ and $\\alpha>180^\\circ-\\angle BAC$. The circumcircle of triangle $APB$ cuts $AC$ at $E$, the circumcircle of triangle $APC$ cuts $AB$ at $F$. Let $Q$ be the point inside triangle $AEF$ such that $\\angle AQE=\\angle AQF=\\alpha$. Let $D$ be the reflection of $Q$ in $EF$. The bisector of angle $EDF$ cuts $AP$ at $T$.\n\na) Prove that $\\angle DET=\\angle ABC$, $\\angle DFT=\\angle ACB$.\n\nb) The line $PA$ cuts the lines $DE$, $DF$ at $M$, $N$, respectively. Let $I$, $J$ be the incenters of triangles $PEM$, $PFN$, respectively, and $K$ the circumcenter of triangle $DIJ$. The line $DT$ cuts $(K)$ at $H$. Prove that $HK$ passes through the incenter of triangle $DMN$.\n"
@title "Vietnam TST 2015 P5 · Test the order on a line of incentres"
@layer part_a [visible=true]
@layer part_b [visible=false]
@layer core [visible=true]
@layer tip [visible=true]
@layer compare [visible=false]
@layer inc [visible=false]
@layer small [visible=false]
@layer angles [visible=false]
@layer end [visible=false]
@layer demo [visible=false]
@view read [layers=main,part_a,-part_b,core,tip,-compare,-inc,-small,-angles,-end,-demo] [viewport=0,3.65,35] [frame=370,370] [ask="Put θ=180°−α, δ=A−θ and x=∠BAP, y=∠PAC. Why are E,F beyond A and ∠APE=∠APF=δ?"] [note="Here x,y<θ<A. On the ray opposite AC choose E with ∠AEB=θ, possible since θ<A. Then ∠AEB+∠APB=180° puts E on (APB). Thus ∠APE=∠ABE=δ. Likewise for F. The sine rule gives AE/AB=AF/AC=sin δ/sin θ. Thus AEF is a reflected scaled copy of ABC, and Q corresponds to P by uniqueness of the two angle loci inside."]
@view bisectors [layers=main,part_a,-part_b,core,tip,compare,-inc,-small,-angles,-end,-demo] [viewport=0,3.65,35] [frame=370,370] [ask="So ∠AEQ=∠PEA=θ−x and ∠AFQ=∠PFA=θ−y. How can projections give PE−DE=PF−DF?"] [note="Project A onto PE and QE. Then PE=AP cos δ+AE cos(θ−x) and DE=QE=AE cos(θ−x)−AQ cos θ. The difference k=AP cos δ+AQ cos θ is the same on the F side. Also ∠DEF=∠QEF=B−(θ−x) by reflection, while ∠PEF=B+(θ−x). Thus ∠DEP=2B, and likewise ∠DFP=2C."]
@view tangent [layers=main,part_a,-part_b,core,tip,-compare,inc,-small,-angles,-end,-demo] [viewport=0,3.65,35] [frame=370,370] [ask="The convex quadrilateral PEDF satisfies Pitot’s equality. Why is T the incircle centre? Which angles follow?"] [note="All four interior angles 2δ,2B,2θ,2C are less than 180°. The converse of Pitot gives an incircle. Its angle bisectors at P,D meet at T since PA bisects EPF. Thus ET and FT halve the angles 2B and 2C, proving part a. Part b requires care with the order of the intersections."]
@view order [layers=main,-part_a,part_b,core,tip,-compare,-inc,-small,-angles,-end,-demo] [viewport=-2.1,5.2,48] [frame=340,380] [ask="Take the order E,D,M and F,N,D with P,N,M. Use PA as positive axis from P. If I,J project to i,j, what are DI,DJ’s projections?"] [note="Use the unit vectors e,f from D to E,F. The tangent length at P to the first small incircle equals i, so its contact on EM is PE−i from E. Thus (I−D)·e=DE−(PE−i)=i−k. Similarly (J−D)·f=j−k. In particular the powers at D are (i−k)² and (j−k)²."]
@view common [layers=main,-part_a,part_b,core,-tip,-compare,-inc,small,-angles,-end,-demo] [viewport=-2.1,5.2,48] [frame=340,380] [ask="Write D=(d,h). Seek W=(w,0) with DW=w−k. Why is this an efficient way to find a second common tangent from D?"] [note="Take w=(|D|²−k²)/(2(d−k)). Here |D|>PE−DE=k by the triangle inequality. The power identities give |D|²−k²=2(d−k)i+2h Iᵧ and similarly for J on the opposite side, forcing d>k. Thus w−k=|D−(k,0)|²/(2(d−k))>0. As the power at W is (w−i)², expansion gives (I−D)·unit(DW)=i−k. Likewise for J. Thus DW is tangent to both small circles."]
@view angles [layers=main,-part_a,part_b,core,-tip,-compare,-inc,small,angles,-end,-demo] [viewport=-2.1,5.2,48] [frame=340,380] [ask="The projections match, so DI and DJ bisect the directions DE,DW and DW,DF. Why is U, the incentre of DMN, on (DIJ)?"] [note="Subtract the two half-sums of ray arguments to get ∠IDJ=θ modulo 180°. Here DW cannot point towards E or F along the same ray, since E,D,M are in that order and W=N would force j=PN, an endpoint contact. Also M,I,U and N,J,U are collinear by internal bisectors. Hence ∠IUJ=90°−∠MDN/2=θ modulo 180° in the pictured orientation, so D,I,J,U are cyclic."]
@view diameter [layers=main,-part_a,part_b,core,-tip,-compare,-inc,-small,angles,end,-demo] [viewport=-2.1,5.2,48] [frame=340,380] [ask="The rays DM and DE are opposite. What does that imply about DU and DH? Could a different order spoil the argument?"] [note="The internal bisectors of the supplementary angles MDN and EDF are perpendicular. Hence ∠UDH=90°, so UH is a diameter of (K), giving the claim for this order and its mirror image. If both M,N lie on the rays DE,DF instead, the two bisectors coincide. The printed assumptions allow that."]
@view counter [layers=main,-part_a,-part_b,-core,-tip,-compare,-inc,-small,-angles,-end,demo] [viewport=5.5,6.8,14.5] [frame=380,420] [ask="Test A=(1,8), B=(0,0), C=(16,0), α=135°. In this second diagram, does HK contain U?"] [note="No. The exact angle loci give P=(648,1656)/305 and Q=(933256,53763208)/5729425, both interior. Here M lies behind P. Using side-length weights for the incentres gives U≈(−2.733,12.537), K≈(−1.310,9.317), H≈(3.483,11.265). Even allowing 0.001 in each coordinate, the absolute determinant of K−H and U−H exceeds 18. Thus part b as printed is false."]
# Equal angles at two interior points
# Source: https://nguyenvanlinh.wordpress.com/wp-content/uploads/2015/03/vn-tst-2015-p5.pdf#page=1

# English translation of the Vietnamese text.

# In Layers, switch between part_a and part_b for the two figures.

B = (-4, 0) [layers=part_a]
C = (4, 0) [layers=part_a]
A = (-2, 3.6) [layers=core]
abc = polygon(A, B, C) [layers=part_a]
# Use the slider to vary both equal angles together.
k = param(3/5, 4/5, 2/3)
α = 180 - k * angle(B, A, C)
U_1 = intersect(perp_bisector(A, B), rotate(line(A, B), A, 90 - α)) [hidden]
V_1 = intersect(perp_bisector(A, C), rotate(line(A, C), A, α - 90)) [hidden]
P = reflect(A, line(U_1, V_1)) [layers=core]
u = circle(U_1, A) [color=blue, opacity=0.65, layers=part_a]
v = circle(V_1, A) [color=teal, opacity=0.65, layers=part_a]
pb = segment(P, B) [color=gray, layers=part_a]
pc = segment(P, C) [color=gray, layers=part_a]
E = intersect(line(A, C), u, other(A)) [layers=core]
F = intersect(line(A, B), v, other(A)) [layers=core]
aef = polygon(A, E, F) [layers=core]
U_2 = intersect(perp_bisector(A, F), rotate(line(A, F), A, 90 - α)) [hidden]
V_2 = intersect(perp_bisector(A, E), rotate(line(A, E), A, α - 90)) [hidden]
Q = reflect(A, line(U_2, V_2)) [label_angle=210, label_dist=21, layers=part_a]
qe = segment(Q, E) [color=gray, layers=part_a]
qf = segment(Q, F) [color=gray, layers=part_a]
qa = segment(Q, A) [color=gray, layers=part_a]
D = reflect(Q, line(E, F)) [layers=core]
dq = segment(D, Q) [color=gray, dash=dashed, layers=part_a]
de = segment(D, E) [layers=core]
df = segment(D, F) [layers=core]
T = intersect(bisector(E, D, F), line(A, P)) [label_angle=75, label_dist=8, layers=tip]
dt = segment(D, T) [color=teal, layers=core]
pt = segment(P, T) [color=blue, layers=part_a]
et = segment(E, T) [color=purple, layers=part_a]
ft = segment(F, T) [color=purple, layers=part_a]
M = intersect(line(P, A), line(D, E)) [layers=part_b]
N = intersect(line(P, A), line(D, F)) [layers=part_b]
em = segment(E, M) [layers=part_b]
fn = segment(F, N) [layers=part_b]
pm = segment(P, M) [color=blue, layers=part_b]
pe = segment(P, E) [color=blue, layers=part_b]
pf = segment(P, F) [color=blue, layers=part_b]
I = incenter(P, E, M) [layers=part_b]
J = incenter(P, F, N) [layers=part_b]
K = circumcenter(D, I, J) [label_angle=180, label_dist=10, layers=part_b]
w = circle(K, D) [color=teal, layers=part_b]
H = intersect(line(D, T), w, other(D)) [label_angle=340, label_dist=12, layers=end]
dh = segment(D, H) [color=teal, layers=end]
hk = line(H, K) [color=purple, layers=end]
U = incenter(D, M, N) [color=purple, label_angle=130, label_dist=11, layers=angles]

pe1 = segment(P, E) [color=blue, layers=compare]
pf1 = segment(P, F) [color=teal, layers=compare]
claim angle(A, P, E) = angle(A, P, F)

omega = circle(T, foot(T, P, E)) [color=orange, layers=inc]
claim angle(D, E, T) = angle(A, B, C)
claim angle(D, F, T) = angle(A, C, B)

c1 = incircle(P, E, M) [color=blue, layers=small]
c2 = incircle(P, F, N) [color=teal, layers=small]
W = intersect(line(P, A), reflect(line(D, E), line(D, I))) [color=orange, label_angle=30, label_dist=11, layers=small]
dw = line(D, W) [color=orange, layers=small]
claim on(foot(I, dw), c1)
claim on(foot(J, dw), c2)

mi = line(M, I) [color=blue, layers=angles]
nj = line(N, J) [color=teal, layers=angles]
claim on(U, mi)
claim on(U, nj)
claim on(U, w)

du = segment(D, U) [color=orange, layers=end]
claim perpendicular(du, dh)
claim on(U, hk)

A0 = (1, 8) [label="A", layers=demo]
B0 = (0, 0) [label="B", layers=demo]
C0 = (16, 0) [label="C", layers=demo]
abc0 = polygon(A0, B0, C0) [layers=demo]
P0 = (648/305, 1656/305) [label="P", color=blue, label_angle=12, label_dist=10, layers=demo]
E0 = intersect(line(A0, C0), circumcircle(A0, P0, B0), other(A0)) [label="E", label_angle=220, label_dist=10, layers=demo]
F0 = intersect(line(A0, B0), circumcircle(A0, P0, C0), other(A0)) [label="F", layers=demo]
aef0 = polygon(A0, E0, F0) [layers=demo]
Q0 = (933256/5729425, 53763208/5729425) [label="Q", color=blue, label_angle=20, label_dist=10, layers=demo]
D0 = reflect(Q0, line(E0, F0)) [label="D", layers=demo]
M0 = intersect(line(P0, A0), line(D0, E0)) [label="M", layers=demo]
N0 = intersect(line(P0, A0), line(D0, F0)) [label="N", label_angle=90, label_dist=10, layers=demo]
dmn0 = polygon(D0, M0, N0) [color=gray, layers=demo]
df0 = segment(D0, F0) [layers=demo]
I0 = incenter(P0, E0, M0) [label="I", label_angle=195, label_dist=10, layers=demo]
J0 = incenter(P0, F0, N0) [label="J", layers=demo]
K0 = circumcenter(D0, I0, J0) [label="K", label_angle=180, label_dist=10, layers=demo]
c0 = circle(K0, D0) [color=teal, layers=demo]
H0 = intersect(bisector(E0, D0, F0), c0, other(D0)) [label="H", layers=demo]
hk0 = line(H0, K0) [color=purple, layers=demo]
U0 = incenter(D0, M0, N0) [label="U", color=orange, label_angle=300, label_dist=10, layers=demo]
du0 = segment(D0, H0) [color=orange, layers=demo]
claim angle(A0, P0, B0) = angle(A0, P0, C0)
claim angle(A0, Q0, E0) = angle(A0, Q0, F0)
claim angle(A0, P0, B0) = angle(A0, Q0, E0)
claim on(U0, du0)
