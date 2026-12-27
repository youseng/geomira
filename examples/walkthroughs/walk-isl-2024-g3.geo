@version 2
@writeup "## ISL 2024 G3\n\nLet $ABCDE$ be a convex pentagon and let $M$ be the midpoint of $AB$. Suppose that segment $AB$ is tangent to the circumcircle of triangle $CME$ at $M$ and that $D$ lies on the circumcircles of triangles $AME$ and $BMC$. Lines $AD$ and $ME$ intersect at $K$, and lines $BD$ and $MC$ intersect at $L$. Points $P$ and $Q$ lie on line $EC$ so that $\\angle PDC=\\angle EDQ=\\angle ADB$.\n\nProve that lines $KP$, $LQ$, and $MD$ are concurrent.\n"
@title "ISL 2024 G3 · Turning two angles into a symmetry"
@layer given [visible=true]
@layer turns [visible=false]
@layer left [visible=false]
@layer right [visible=false]
@layer cross [visible=false]
@layer axis [visible=false]
@layer leftLines [visible=false]
@layer rightLines [visible=false]
@layer finish [visible=false]
@view step_1 [layers=main,given,-turns,-left,-right,-cross,-axis,-leftLines,-rightLines,-finish] [ask="The lines through K and L look unrelated. Which angles at D can the tangent at M reproduce?"] [note="Use the rays DP and DQ inside ∠EDC, as in the diagram. This specifies the intended choices on line EC. Write α = ∠ECM and β = ∠MEC. The tangent at M gives α = ∠EMA and β = ∠BMC. The circles through D give α = ∠EDA and β = ∠BDC."]
@view step_2 [layers=main,given,turns,-left,-right,-cross,-axis,-leftLines,-rightLines,-finish] [ask="Write α = ∠ECM = ∠EDA and β = ∠MEC = ∠BDC. Subtract the given angle ∠ADB. What do ∠ADP and ∠QDB become?"] [note="Compare the two ways to split ∠ADC, using ∠PDC = ∠ADB. This gives ∠ADP = ∠BDC = β. Splitting ∠EDB in the same way gives ∠QDB = ∠EDA = α. Each angle at D now matches an angle at the end of EC."]
@view step_3 [layers=main,-given,-turns,left,-right,-cross,-axis,leftLines,-rightLines,-finish] [ask="∠KDP = ∠KEP = β. What circle follows, and which direction does it give KP?"] [note="The equal angles on KP put D, E, K, P on one circle. On its chord EK, ∠EPK = ∠EDK = α = ∠ECM. The common line EC then gives KP ∥ MC."]
@view step_4 [layers=main,-given,-turns,-left,right,-cross,-axis,-leftLines,rightLines,-finish] [ask="We have KP ∥ MC. Since ∠QDL = ∠QCL = α, how does the other side work?"] [note="The circle through C, D, Q, L gives ∠LQC = ∠LDC = β = ∠MEC, so LQ ∥ ME. We now want a symmetry exchanging K with L and ME with MC while fixing the line MD."]
@view step_5 [layers=main,-given,-turns,-left,-right,cross,-axis,-leftLines,-rightLines,-finish] [ask="Take R = DA ∩ MC and S = DB ∩ ME. Why do both lie on the circle through C, D and E?"] [note="Use directed angles modulo 180°. Since S lies on DB and ME, ∠SDC = ∠BDC = β = ∠SEC. Similarly ∠EDR = ∠EDA = α = ∠ECR. Hence C, D, E, R, S are cyclic. This gives ∠SRC = ∠SEC = ∠BMC. As RC is on MC, RS is parallel to AB."]
@view step_6 [layers=main,-given,-turns,-left,-right,cross,axis,-leftLines,-rightLines,-finish] [ask="RS ∥ AB. With origin M and axes MB and MD, which coordinate flip exchanges A with B and R with S?"] [note="Use MB and MD as a basis even if the axes are oblique. The map (x, y) ↦ (−x, y) fixes MD and swaps A and B since MA = MB. It takes DA to DB. It preserves every line parallel to AB, so it swaps R and S on RS. It therefore swaps MC and ME and takes K = DA ∩ ME to L = DB ∩ MC. This affine reflection preserves parallelism even though it may change angles and lengths."]
@view step_7 [layers=main,-given,-turns,-left,-right,-cross,axis,leftLines,rightLines,-finish] [ask="The flip swaps K and L, and MC and ME. What does it do to the intersection of KP and LQ?"] [note="It takes the line through K parallel to MC to the line through L parallel to ME. Those are KP and LQ. Their intersection T is fixed, hence lies on MD. We can also see this in the parallelogram MKTL. The flip exchanges K and L, so the midpoint of KL lies on MD. This is also the midpoint of MT, so that entire diagonal lies on MD."]
@view step_8 [layers=main,-given,-turns,-left,-right,-cross,axis,leftLines,rightLines,finish] [ask="KP, LQ and MD meet for the interior rays. With ordinary angles, could choosing P beyond C on line EC spoil concurrence?"] [note="Yes. The subtraction at D used interior rays. For a different configuration take A=(−1,0), B=(1,0), C=(4,4), D=(0,7), E=(−4,4). The pentagon is convex, (CME) has center (0,4) and radius 4, and the other circles have equations x² + y² ± x − 7y = 0. Take P=(351/44,4) beyond C and Q=(−9/4,4) inside EC. All three angles are acute with tangent 7/24. For instance, writing p for the x-coordinate of P gives tan ∠PDC = 3(p − 4)/(4p + 9). We have K=(−7/8,7/8) and L=(7/8,7/8). LQ meets MD at (0,7/4), whose join to K meets EC at (9/4,4), different from P. Thus the printed line condition needs the intended ray choices when angles are unsigned."]
# A circle tangent at a side midpoint

A = (-4, 0)
B = (4, 0) [label_angle=210, label_dist=8]
M = midpoint(A, B) [label_angle=245, label_dist=11]
O = on(perp(M, line(A, B)), 7/8) [label="", color=gray]
w = circle(O, M) [color=gray]
C = on(w, 0)
E = on(w, 170)
u = circumcircle(A, M, E) [color=blue, layers=given]
v = circumcircle(B, M, C) [color=teal, layers=given]
D = intersect(u, v, other(M))
q = polygon(A, B, C, D, E)
K = intersect(line(A, D), line(M, E)) [label_angle=200, label_dist=11]
L = intersect(line(B, D), line(M, C)) [label_angle=85, label_dist=11]
P = intersect(line(E, C), ray(D, rotate(C, D, -angle(A, D, B)))) [label_angle=70, label_dist=6]
Q = intersect(line(E, C), ray(D, rotate(E, D, angle(A, D, B)))) [label_angle=205, label_dist=8]
s_1 = segment(A, D) [color=blue]
s_2 = segment(M, E) [color=blue]
s_3 = segment(D, P) [color=blue]
s_4 = segment(B, D) [color=teal]
s_5 = segment(M, C) [color=teal]
s_6 = segment(D, Q) [color=teal]
s_7 = segment(E, C) [color=gray]
z = line(K, P) [color=purple, layers=leftLines]
y = line(L, Q) [color=purple, layers=rightLines]
x = line(M, D) [color=purple, layers=axis]

m_EDA = mark_angle(E, D, A) [color=teal, layers=turns]
m_BDC = mark_angle(B, D, C) [color=orange, layers=turns]

lp = circumcircle(D, E, K) [color=orange, layers=left]
m_KDP = mark_angle(K, D, P) [color=orange, layers=left]
m_KEP = mark_angle(K, E, P) [color=orange, layers=left]

rq = circumcircle(C, D, L) [color=purple, layers=right]
m_QDL = mark_angle(Q, D, L) [color=purple, layers=right]
m_QCL = mark_angle(Q, C, L) [color=purple, layers=right]

R = intersect(line(D, A), line(M, C)) [color=orange, layers=cross]
S = intersect(line(D, B), line(M, E)) [color=orange, layers=cross]
big = circumcircle(C, D, E) [color=orange, layers=cross]
rs = segment(R, S) [color=purple, layers=cross]
ext_AR = segment(A, R) [color=gray, layers=cross]
ext_BS = segment(B, S) [color=gray, layers=cross]
ext_RM = segment(R, M) [color=gray, layers=cross]
ext_SM = segment(S, M) [color=gray, layers=cross]

T = intersect(z, y) [color=orange, label_angle=340, label_dist=6, layers=finish]
kl = segment(K, L) [color=orange, layers=finish]
mt = segment(M, T) [color=orange, layers=finish]
