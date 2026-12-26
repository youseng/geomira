@version 2
@writeup "## IGO 2020 Advanced P5\n\nConsider an acute-angled triangle $\\triangle ABC$ ($AC>AB$) with its orthocenter $H$ and circumcircle $\\Gamma$. Points $M$ and $P$ are the midpoints of the segments $BC$ and $AH$, respectively. The line $\\overline{AM}$ meets $\\Gamma$ again at $X$ and point $N$ lies on the line $\\overline{BC}$ so that $\\overline{NX}$ is tangent to $\\Gamma$. Points $J$ and $K$ lie on the circle with diameter $MP$ such that $\\angle AJP=\\angle HNM$ ($B$ and $J$ lie on the same side of $\\overline{AH}$) and circle $\\omega_1$, passing through $K$, $H$, and $J$, and circle $\\omega_2$, passing through $K$, $M$, and $N$, are externally tangent to each other. Prove that the common external tangents of $\\omega_1$ and $\\omega_2$ meet on the line $\\overline{NH}$.\n"
@title "IGO 2020 Advanced P5 · Read two perpendicular chords from tangency"
@layer axes [visible=false]
@layer secant [visible=false]
@layer aux [visible=false]
@layer right [visible=false]
@layer transfer [visible=false]
@layer radii [visible=false]
@layer finish [visible=false]
@view read [layers=main,-axes,-secant,-aux,-right,-transfer,-radii,-finish] [viewport=2.1,4.5,15] [frame=370,410] [ask="The external tangents meet at a centre of dilation. Which two radii would you try to make parallel and equally directed?"] [note="Use the radii to H and N. To get their directions from the opposite radii at the contact K, we will look for HK ⟂ NK. A second right angle at J will allow us to read that off from tangency."]
@view setup [layers=main,axes,-secant,-aux,-right,-transfer,-radii,-finish] [viewport=2.1,4.5,15] [frame=370,410] [ask="Put D = AH ∩ BC at (0,0), A = (0,a), H = (0,h), M = (m,0). If p = (a+h)/2 and q = (a−h)/2, where is O?"] [note="Orient BC from B to C. Acuteness and AC > AB give a>h>0 and m>0. The circumcentre is O=(m,q), since OH as vectors satisfies OH = OA+OB+OC. The radius squared is m²+p². Write N=(n,0)."]
@view tangent [layers=main,axes,secant,-aux,-right,-transfer,-radii,-finish] [viewport=2.1,4.5,15] [frame=370,410] [ask="Set X = M+s(A−M). What does the tangent condition (N−O)·(X−O) = m²+p² give for n?"] [note="Power at M gives s=−(m²+ah)/(m²+a²), since MA·MX = MB² = m²+ah. The tangent equation reduces to −s[m(n−m)+aq]=m²+ah. Therefore mn=2m²+ap and n>m. In particular cot ∠HNM = n/h."]
@view angle [layers=main,axes,-secant,aux,-right,-transfer,-radii,-finish] [viewport=2.1,4.5,15] [frame=370,410] [ask="Write J=(x,y) with x<0. Its circle gives x²+y²=mx+py. How can the cotangent of ∠AJP locate J?"] [note="The dot product of JA,JP is mx−ay+ap and their absolute cross product is −qx. Equating the quotient to n/h gives y=p+(m+qn/h)x/a. Seek the other intersection of this line with the diameter circle besides P."]
@view right [layers=main,axes,-secant,aux,right,-transfer,-radii,-finish] [viewport=2.1,4.5,15] [frame=370,410] [ask="Try the circle on DH. Its common chord with the circle on MP has equation mx+qy=0. Why must J lie there?"] [note="The second common point is (−hmq,hm²)/(m²+q²), obtained from x²+y²=hy and mx+qy=0. It satisfies mx−ay+ap = −qxn/h by mn=2m²+ap. Thus it is the second point besides P on the line from the preceding step. So HJ ⟂ DJ."]
@view transfer [layers=main,axes,-secant,aux,right,transfer,-radii,-finish] [viewport=2.1,4.5,15] [frame=370,410] [ask="Use directed angles. Subtract the two tangent–chord equations at K. How can the circle through J,K,M,D remove K?"] [note="If τ is the common tangent, then ∠(τ,KJ)=∠(HK,HJ) and ∠(τ,KM)=∠(NK,NM). Subtract to get ∠(KM,KJ)=∠(HK,HJ)−∠(NK,NM). The left side is ∠(DM,DJ). Since DM and NM agree as lines, ∠(NK,HK)=∠(DJ,HJ)=90°."]
@view radii [layers=main,-axes,-secant,-aux,-right,transfer,radii,-finish] [viewport=2.1,4.5,15] [frame=370,410] [ask="Now HK ⟂ NK. The radii to K point opposite ways. What happens when each is reflected across its chord bisector?"] [note="Reflect the unit radial vectors to K in the perpendicular bisectors of KH and KN respectively. This gives the unit radial vectors to H and N. The two reflection axes are perpendicular, so their linear actions differ by a half-turn. The resulting directions agree."]
@view finish [layers=main,-axes,-secant,-aux,-right,-transfer,radii,finish] [ask="Equal radial directions pair H with N under the direct dilation. Why does its centre lie on NH? Can the radii be equal?"] [note="The external tangent intersection is the dilation centre, hence lies on NH. To exclude translation, HK ⟂ NK gives x²+y²=nx+hy at K. Subtract the MP equation to get y=ux with u=(n−m)/q. Substitution gives x=(m+pu)/(1+u²) and x/m+y/a=1 by qmu=m²+ap. Equal radii would make K midway between the centres, whose difference is N−H. The second centre has abscissa (n+m)/2, forcing K=(m/2,a/2), inside the MP circle since m²+ah>0."]
# The external tangents of two touching circles

B = (-4, 0)
C = (4, 0)
A = (-2.7, 5.5)
abc = polygon(A, B, C)
Γ = circumcircle(A, B, C) [color=blue, label="Γ"]
H = orthocenter(A, B, C) [label_angle=315]
M = midpoint(B, C) [label_angle=20, label_dist=16]
P = midpoint(A, H) [label_angle=195, label_dist=7]
ah = segment(A, H) [color=gray]
X = intersect(line(A, M), Γ, other(A))
ax = segment(A, X) [color=gray]
N = intersect(line(B, C), tangent(X, Γ))
cn = segment(C, N) [color=gray]
nx = segment(N, X) [color=blue]
u = diameter_circle(M, P) [color=gray, dash=dashed]
mp = segment(M, P) [color=gray, dash=dashed]
s = rotate(line(P, A), P, -angle(H, N, M)) [hidden]
v = circle(intersect(perp(P, s), perp_bisector(A, P)), P) [hidden]
J = intersect(u, v, other(P)) [label_angle=170, label_dist=15]
aj = segment(A, J) [color=gray]
pj = segment(P, J) [color=gray]
K = intersect(u, line(A, M), other(M)) [label_angle=30, label_dist=14]
ω_1 = circumcircle(K, H, J) [color=teal, label="ω_1", label_angle=165, label_dist=11]
ω_2 = circumcircle(K, M, N) [color=purple, label="ω_2"]
t_1 = tangent(ω_1, ω_2, along(-), orient(+)) [layers=finish]
t_2 = tangent(ω_1, ω_2, along(-), orient(-)) [layers=finish]
nh = line(N, H) [color=gray, layers=finish]
T = intersect(t_1, t_2) [label="", layers=finish]

D = foot(A, B, C) [color=orange, layers=axes]
O = center(Γ) [color=blue, layers=axes]
ad = segment(A, D) [color=orange, layers=axes]
om = segment(O, M) [color=blue, layers=axes]
od = mark_right(A, D, M) [color=orange, layers=axes]

ox = segment(O, X) [color=blue, layers=secant]
rx = mark_right(O, X, N) [color=blue, layers=secant]
hn = segment(H, N) [color=orange, layers=secant]

hd = segment(H, D) [color=orange, layers=aux]
hj = segment(H, J) [color=teal, layers=aux]

dj = segment(D, J) [color=orange, layers=right]
small = diameter_circle(D, H) [color=orange, layers=right]
rj = mark_right(H, J, D) [color=orange, layers=right]

kh = segment(K, H) [color=teal, layers=transfer]
kn = segment(K, N) [color=purple, layers=transfer]
kj = segment(K, J) [color=teal, layers=transfer]
km = segment(K, M) [color=purple, layers=transfer]
tau = tangent(K, ω_1) [color=orange, dash=dashed, layers=transfer]

O_1 = center(ω_1) [color=teal, layers=radii]
O_2 = center(ω_2) [color=purple, layers=radii]
rad = segment(O_1, O_2) [color=orange, layers=radii]
oh = segment(O_1, H) [color=teal, layers=radii]
onr = segment(O_2, N) [color=purple, layers=radii]
rk = mark_right(H, K, N) [color=orange, layers=radii]

claim on(J, small)
claim perpendicular(HK, NK)
claim parallel(line(O_1, H), line(O_2, N))
claim concurrent(t_1, t_2, nh)
