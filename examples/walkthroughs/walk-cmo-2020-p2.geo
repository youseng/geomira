@version 2
@writeup "## CMO 2020 P2\n\nAs shown in the figure, in triangle $ABC$, $AB>AC$, and the bisector of $\\angle BAC$ meets side $BC$ at $D$. Point $P$ lies on the extension of segment $DA$ beyond $A$. Line $PQ$ is tangent to the circumcircle of $\\triangle ABD$ at $Q$ ($Q$ and $B$ lie on the same side of line $AD$), and line $PR$ is tangent to the circumcircle of $\\triangle ACD$ at $R$ ($R$ and $C$ lie on the same side of line $AD$). Segments $BR$ and $CQ$ meet at $K$. The line through $K$ parallel to $BC$ meets $QD, AD, RD$ at $E,L,F$, respectively. Prove that $EL=FK$.\n"
@title "CMO 2020 P2 · Reflect a ratio after a negative inversion"
@layer given [visible=true]
@layer marks [visible=true]
@layer centre [visible=false]
@layer arc [visible=false]
@layer images [visible=false]
@layer powerPt [visible=false]
@layer focus [visible=false]
@layer touch [visible=false]
@layer split [visible=false]
@layer rings [visible=false]
@layer horizontal [visible=false]
@layer passage [visible=false]
@layer target [visible=false]
@view look [layers=main,given,marks,-centre,-arc,-images,-powerPt,-focus,-touch,-split,-rings,-horizontal,-passage,-target] [ask="If E,L,K,F lie on one line, how would you express EL = FK using just one midpoint?"] [note="L and K should be mirror images about the midpoint of EF. Since E and F are on two rays from D, this is a statement about the four lines DQ, DA, DK, DR. We may cut them by any convenient parallel to BC."]
@view choose [layers=main,given,marks,centre,arc,-images,-powerPt,-focus,-touch,-split,-rings,-horizontal,-passage,-target] [ask="Which inversion can swap B and C and still straighten both circles? Follow it by a half-turn."] [note="Use signed power −DB·DC at D. The other intersection M of AD with the circumcircle of ABC is the image of A by power at D. The equal angles at A give MB = MC. Here is the symmetry we need."]
@view line [layers=main,-given,-marks,centre,-arc,images,powerPt,focus,-touch,-split,-rings,-horizontal,-passage,-target] [ask="Where do the blue and green circles go? What does the tangent PQ become?"] [note="The circles become lines MC and MB. P goes to P′ between D and M. Line PQ becomes the circle through D, P′ and Q′, tangent to MC at Q′. The map preserves tangency. The half-turn moves Q′ to the C side of AD, so it lies on ray MC. Similarly R′ is on ray MB."]
@view equal [layers=main,-given,-marks,centre,-arc,images,powerPt,-focus,touch,-split,-rings,-horizontal,-passage,-target] [ask="Take power at M in the two new tangent circles. Where exactly are Q′ and R′?"] [note="MQ′² = MD·MP′ = MR′². These lengths are less than MD² and MD < MB = MC since D lies inside BC. Thus Q′ and R′ lie in the two sides, and Q′R′ ∥ BC."]
@view transfer [layers=main,-given,-marks,centre,-arc,images,-powerPt,-focus,-touch,split,-rings,-horizontal,-passage,-target] [ask="Let H = MD ∩ Q′R′. What fraction of R′Q′ does H cut off? Which point must be on DK?"] [note="By similarity R′H/HQ′ = BD/DC. Write J for the reflection of H about the midpoint of Q′R′. We need D, K, J collinear. To recognize DK without calculating K, look at the images of the two lines defining K."]
@view axis [layers=main,-given,-marks,centre,-arc,images,-powerPt,-focus,-touch,-split,rings,-horizontal,-passage,-target] [ask="Which two circles share D and the image of K? How can we locate their radical axis using parallel chords?"] [note="CQ and BR become circles DBQ′ and DCR′. They share D and K′, so the difference of their powers vanishes on DK. Measure horizontal coordinates in units BC with B at 0, C at 1. Put D at d, Q′ at q and R′ at r. Symmetry gives q+r = 1."]
@view chords [layers=main,-given,-marks,centre,-arc,images,-powerPt,-focus,-touch,-split,rings,horizontal,-passage,-target] [ask="On the line R′Q′, what are the other endpoints of the chords through Q′ and R′?"] [note="The midpoints of parallel chords have the same horizontal coordinate. Thus the other endpoint in DBQ′ has coordinate d−q. In DCR′ it is d+1−r = d+q. This computation still works for a repeated endpoint."]
@view zero [layers=main,-given,-marks,centre,-arc,images,-powerPt,-focus,-touch,split,rings,-horizontal,-passage,-target] [ask="Evaluate power in DBQ′ minus power in DCR′ at Q′ and R′. Where is its zero?"] [note="At Q′ we get 0−(q−r)(−d) = d(q−r). At R′ we get (r−q)(r−d+q)−0 = −(1−d)(q−r). The difference is affine, so its zero satisfies Q′J/JR′ = d/(1−d). This is precisely H reflected."]
@view returning [layers=main,-given,marks,centre,-arc,images,-powerPt,-focus,-touch,split,-rings,-horizontal,passage,-target] [ask="Project this reflection from D back to the original parallel. Which points correspond?"] [note="The homothety carries Q′, H, J, R′ to E, L, K, F. Thus EL = FK. The inversion gave the parallel, but the midpoint transfer uses an ordinary homothety. Ask which step would fail without the angle bisector."]
@view recap [layers=main,given,marks,-centre,-arc,-images,-powerPt,-focus,-touch,-split,-rings,-horizontal,-passage,target] [ask="How could you spot the reflection in a fresh diagram before choosing any inversion?"] [note="Rewrite equal lengths on a line as coincident midpoints. When the four points lie on rays through a common centre, seek a more useful parallel section. Here two circles through that centre suggested the inversion."]
# Tangents to the circumcircles on either side of a bisector
# Source: https://upload.xuanyan.ws/chinese-mathematical-olympiads.pdf#page=65
# 35th CMO, held in 2019. English translation from Chinese.

A = (1.9, 3.9) [layers=given]
B = (-4, 0)
C = (4, 0)
abc = polygon(A, B, C) [layers=given]
D = intersect(bisector(B, A, C), line(B, C)) [label_angle=185, label_dist=12]
P = on(ray(A, reflect(D, A)), 17/20) [layers=given]
pd = segment(P, D) [layers=given]
u = circumcircle(A, B, D) [color=blue, layers=given]
v = circumcircle(A, C, D) [color=teal, layers=given]
Q = tangent_point(P, u, same_side(B, line(A, D))) [color=blue, layers=given]
R = tangent_point(P, v, same_side(C, line(A, D))) [color=teal, layers=given]
pq = segment(P, Q) [color=blue, layers=given]
pr = segment(P, R) [color=teal, layers=given]
br = segment(B, R) [layers=given]
cq = segment(C, Q) [layers=given]
K = intersect(br, cq) [label_angle=260, layers=marks]
qd = segment(Q, D) [color=blue, layers=given]
rd = segment(R, D) [color=teal, layers=given]
g = parallel(K, line(B, C)) [hidden]
E = intersect(g, qd) [color=purple, label_angle=140, label_dist=12, layers=marks]
L = intersect(g, pd) [color=purple, label_angle=120, label_dist=12, layers=marks]
F = intersect(g, rd) [color=purple, label_angle=330, label_dist=12, layers=marks]
ef = segment(E, F) [color=purple, width=2, layers=given]

inv = inversion(circle(D, sqrt(dist(D, B)*dist(D, C)))) [layers=centre]
M = reflect(apply(inv, A), D) [color=orange, label_angle=270, layers=centre]

pm0 = segment(D, M) [color=orange, layers=arc]
mb0 = segment(M, B) [color=orange, layers=arc]
mc0 = segment(M, C) [color=orange, layers=arc]

Q' = reflect(apply(inv, Q), D) [color=blue, label_angle=5, label_dist=12, layers=images]
R' = reflect(apply(inv, R), D) [color=teal, label_angle=175, label_dist=12, layers=images]
mb = segment(M, B) [color=teal, layers=images]
mc = segment(M, C) [color=blue, layers=images]
bc = segment(B, C) [layers=images]
md = segment(M, D) [color=orange, layers=images]
qr = segment(Q', R') [color=purple, width=2, layers=images]

P' = reflect(apply(inv, P), D) [color=orange, label_angle=314, label_dist=11, layers=powerPt]

tan = circumcircle(P', D, Q') [color=blue, layers=focus]

tc = circumcircle(P', D, Q') [color=blue, layers=touch]
tb = circumcircle(P', D, R') [color=teal, layers=touch]

H = intersect(md, qr) [color=orange, label_angle=285, label_dist=12, layers=split]
J = reflect(H, midpoint(Q', R')) [color=purple, label_angle=245, label_dist=12, layers=split]
dj = segment(D, J) [color=purple, width=2, layers=split]

red = circumcircle(D, B, Q') [color=blue, layers=rings]
vio = circumcircle(D, C, R') [color=teal, layers=rings]

span = line(Q', R') [color=orange, dash=dashed, layers=horizontal]

t1 = line(D, Q') [color=blue, layers=passage]
t2 = line(D, R') [color=teal, layers=passage]
t3 = line(D, J) [color=purple, layers=passage]
t4 = line(D, H) [color=orange, layers=passage]
ef2 = segment(E, F) [color=purple, width=2, layers=passage]

el = segment(E, L) [color=orange, width=3, layers=target]
fk = segment(F, K) [color=orange, width=3, layers=target]

claim EL = FK
claim MB = MC
claim collinear(D, J, K)
claim parallel(line(Q', R'), BC)
