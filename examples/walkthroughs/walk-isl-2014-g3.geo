@version 2
@writeup "## ISL 2014 G3\n\nLet $\\Omega$ and $O$ be the circumcircle and the circumcentre of an acute-angled triangle $ABC$ with $AB>BC$. The angle bisector of $\\angle ABC$ intersects $\\Omega$ at $M\\ne B$. Let $\\Gamma$ be the circle with diameter $BM$. The angle bisectors of $\\angle AOB$ and $\\angle BOC$ intersect $\\Gamma$ at points $P$ and $Q$, respectively. The point $R$ is chosen on the line $PQ$ so that $BR=MR$.\n\nProve that $BR\\parallel AC$. (Here we always assume that an angle bisector is a ray.)\n"
@title "ISL 2014 G3 · Turn two perpendiculars into a radical axis"
@layer target [visible=false]
@layer right [visible=false]
@layer feet [visible=false]
@layer pair [visible=false]
@view read [layers=main,-target,-right,-feet,-pair] [ask="BR must be parallel to AC. Which line is perpendicular to AC? Where would you look for a right angle with one endpoint B?"] [note="M is the arc midpoint of AC away from B, so OM ⟂ AC. The circle with diameter BM supplies the right angle. Do not assume that R is on that circle."]
@view line [layers=main,target,-right,-feet,-pair] [ask="Let N be the other crossing of OM with Γ. Then BN ∥ AC. Why does a second circle with diameter BO look promising?"] [note="N lies on the diameter circle of BO, since BN ⟂ OM. K, the midpoint of BM, lies there too since OK ⟂ BM. Also O and K lie on the perpendicular bisector of BM, which contains R."]
@view three [layers=main,target,right,-feet,-pair] [ask="The two circles share BN as a radical axis. We need BN, OK and PQ concurrent. Which four points should a third circle contain?"] [note="We want a circle through O,K,P,Q. Then its radical axes with the diameter circles BO and BM are OK and PQ. K is already equidistant from P and Q. What angle-bisector fact would make K an arc midpoint?"]
@view angles [layers=main,target,-right,feet,-pair] [ask="Let E and D bisect AB and BC. Why do E and D lie on the circle of diameter BO, and what are the lines OE and OD?"] [note="Each foot makes a right angle. Since ABC is acute, OE and OD are exactly the rays OP and OQ. In the diameter circle the equal angles EBK and KBD at B give equal directed angles (OE,OK) and (OK,OD) modulo 180°."]
@view arcs [layers=main,target,-right,feet,pair] [ask="K lies on the perpendicular bisector of PQ and OK bisects the two lines OP and OQ. Why is K on the circle through O, P, Q?"] [note="The two bisector lines of OP and OQ meet the perpendicular bisector of PQ at the two arc midpoints. Here OP and OQ have different lengths. Otherwise the centre K would be on their internal bisector, whereas OK is the external one. To check this, take OB as direction 0°, OC at 2A and OA at −2C. The directions of OP, OQ are −C and A. Since C > A, OK has direction A + B/2 = 90° + (A − C)/2."]
@view finish [layers=main,target,right,-feet,pair] [ask="R lies on OK and PQ, so its powers to all three circles agree. Which line must contain R, and where did the parallelism come from?"] [note="R lies on the remaining radical axis BN. Thus BR ∥ AC by the diameter angle at N. The length condition BR = MR supplied the line OK. The target parallelism supplied the other radical axis before we even knew the third circle."]
# Angle bisectors from the circumcentre

A = (1, 13)
B = (-4, 0)
C = (4, 0)
abc = polygon(A, B, C)
Ω = circumcircle(A, B, C) [color=blue, label="Ω"]
O = center(Ω)
M = intersect(bisector(A, B, C), Ω, other(B))
Γ = diameter_circle(B, M) [color=teal, label="Γ", label_angle=135, label_dist=9]
P = intersect(bisector(A, O, B), Γ, near(B))
Q = intersect(bisector(B, O, C), Γ, near(B))
R = intersect(line(P, Q), perp_bisector(B, M))
s_1 = segment(B, M) [color=gray]
s_2 = segment(O, A) [color=gray]
s_3 = segment(O, B) [color=gray]
s_4 = segment(O, C) [color=gray]
s_5 = segment(O, P) [color=gray]
s_6 = segment(O, Q) [color=gray]
u = line(P, Q) [color=teal]
s_7 = segment(B, R) [color=purple, layers=pair]

K = midpoint(B, M) [layers=target]
N = intersect(line(O, M), Γ, other(M)) [layers=target]
om = line(O, M) [color=orange, dash=dashed, layers=target]
bn = line(B, N) [color=orange, layers=target]
ok = line(O, K) [color=purple, dash=dashed, layers=target]

bo = diameter_circle(B, O) [color=orange, layers=right]

E = midpoint(A, B) [layers=feet]
D = midpoint(B, C) [layers=feet]
eb = segment(E, B) [color=purple, layers=feet]
bd = segment(B, D) [color=purple, layers=feet]
ko = segment(K, O) [color=purple, layers=feet]

aux = circumcircle(O, P, Q) [color=red, dash=dashed, layers=pair]
kp = segment(K, P) [color=teal, layers=pair]
kq = segment(K, Q) [color=teal, layers=pair]

claim on(K, bo)
claim on(K, aux)
claim on(R, bn)
claim parallel(BR, AC)
