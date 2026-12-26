@version 2
@writeup "## IGO 2024 Advanced P4\n\nPoint $P$ is inside the acute triangle $\\bigtriangleup ABC$ such that $\\angle BPC=90^{\\circ}$ and $\\angle BAP=\\angle PAC$. Let $D$ be the projection of $P$ onto the side $BC$. Let $M$ and $N$ be the incenters of the triangles $\\bigtriangleup ABD$ and $\\bigtriangleup ADC$ respectively. Prove that the quadrilateral $BMNC$ is cyclic.\n"
@title "IGO 2024 Advanced P4 · A rectangle after inversion"
@layer given [visible=true]
@layer images [visible=false]
@layer rays [visible=false]
@layer diagonal [visible=false]
@layer original [visible=false]
@layer first [visible=false]
@layer second [visible=false]
@layer lines [visible=false]
@layer goal [visible=false]
@view start [layers=main,given,-images,-rays,-diagonal,-original,-first,-second,-lines,-goal] [ask="Because PB ⟂ PC, take P as origin with B,C on the positive axes. How can inversion turn D into a rectangle corner?"] [note="Invert with center P and any fixed positive power. The image of BC is the circle with diameter PD′ since PD ⟂ BC. It passes through B′ and C′. Thus P,B′,D′,C′ form a rectangle."]
@view rectangle [layers=main,-given,images,-rays,-diagonal,-original,-first,-second,-lines,-goal] [ask="Write B′ = (b,0), C′ = (0,c), D′ = (b,c). Why can we set A′ = (−u,−v) with u,v positive?"] [note="The ray from A through the interior point P continues into segment BC, so the opposite ray PA points into the third quadrant. Inversion keeps rays. We will compare the slopes from A′ to both corners on the axes."]
@view bisector [layers=main,-given,images,rays,-diagonal,-original,-first,-second,-lines,-goal] [ask="The angle bisector gives ∠PB′A′ = ∠PC′A′. Why, and what relation does this give?"] [note="Equal products PA·PA′ = PB·PB′ yield similar triangles PAB and PB′A′. Thus ∠PB′A′ = ∠PAB. The same argument at C gives the other angle. Taking tangents gives v/(u+b) = u/(v+c), or u(u+b) = v(v+c)."]
@view turn [layers=main,-given,images,rays,diagonal,-original,-first,-second,-lines,-goal] [ask="Let θ = arctan(v/u). Why does line A′D′ have direction 90°−θ while A′P has direction θ?"] [note="The slope (v+c)/(u+b) equals u/v. Hence the directed turn ∠PA′D′ equals 90°−2θ. Inversion gives opposite orientations in similar triangles PA′D′ and PDA, so ∠PDA = 2θ−90°."]
@view original [layers=main,given,-images,-rays,-diagonal,original,-first,-second,-lines,-goal] [ask="The turn from DB to DP is −90°. What does this give for ∠ADB, and why does that put M on (APB)?"] [note="The directed turn from DB to DA is 2θ−180°, hence ordinary ∠ADB = 180°−2θ. Now ∠AMB = 90°+∠ADB/2 = 180°−θ = ∠APB by the incenter angle formula. M and P lie on the same side of AB, so A,P,M,B are cyclic."]
@view centers [layers=main,given,-images,-rays,-diagonal,original,first,second,-lines,-goal] [ask="By symmetry A,P,N,C are cyclic as well. Which point lies on AP, BM and CN?"] [note="The incenter I of ABC lies on AP. Since M bisects the angle at B in ABD and N bisects the angle at C in ADC, I also lies on BM and CN. Thus the two circles have equal powers at I."]
@view finish [layers=main,given,-images,-rays,-diagonal,-original,first,second,lines,goal] [ask="Use directed secants through I. Which equality gives the required circle?"] [note="The common chord AP gives IB·IM = IA·IP = IC·IN. The converse of the secant theorem now puts B,M,N,C on one circle. This last step uses the three bisectors of ABC together."]
# An angle bisector through a right angle

A = (-0.8, 6.3)
B = (-4, 0)
C = (4, 0)
abc = polygon(A, B, C)
P = intersect(bisector(B, A, C), diameter_circle(B, C), same_side(A, line(B, C)))
ap = segment(A, P) [color=blue]
bp = segment(B, P) [color=blue]
cp = segment(C, P) [color=blue]
r = mark_right(B, P, C)
D = foot(P, B, C)
pd = segment(P, D) [color=gray]
s = mark_right(P, D, C)
ad = segment(A, D) [color=teal]
M = incenter(A, B, D) [label_angle=250, label_dist=5, layers=given]
N = incenter(A, D, C) [label_angle=315, layers=given]
q = polygon(B, M, N, C) [color=purple, dash=dashed, layers=goal]

pwr = 0.56 * dist(P, D) * dist(P, D) [layers=images]
B' = homothety(B, P, pwr/(dist(P, B)*dist(P, B))) [color=blue, label_angle=180, label_dist=8, layers=images]
C' = homothety(C, P, pwr/(dist(P, C)*dist(P, C))) [color=teal, label_angle=0, label_dist=8, layers=images]
D' = homothety(D, P, 0.56) [color=orange, label_angle=215, label_dist=7, layers=images]
A' = homothety(A, P, pwr/(dist(P, A)*dist(P, A))) [color=purple, layers=images]
rect = polygon(P, B', D', C') [color=orange, layers=images]

ab = segment(A', B') [color=blue, layers=rays]
ac = segment(A', C') [color=teal, layers=rays]
pa = segment(P, A') [color=purple, layers=rays]

dg = segment(A', D') [color=orange, width=2, layers=diagonal]

mb = segment(M, B) [color=orange, layers=original]
ma = segment(M, A) [color=orange, layers=original]

w1 = circumcircle(A, P, B) [color=teal, layers=first]

w2 = circumcircle(A, P, C) [color=blue, layers=second]

I = incenter(A, B, C) [color=purple, label_angle=25, label_dist=5, layers=lines]
bi = segment(B, I) [color=orange, layers=lines]
ci = segment(C, I) [color=orange, layers=lines]

w3 = circumcircle(B, C, M) [color=purple, layers=goal]
