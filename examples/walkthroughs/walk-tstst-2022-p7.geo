@version 2
@writeup "## USA TSTST 2022 P7\n\nLet $ABCD$ be a parallelogram. Point $E$ lies on segment $CD$ such that\n\n$$\n2 \\angle AEB=\\angle ADB+\\angle ACB,\n$$\n\nand point $F$ lies on segment $B C$ such that\n\n$$\n2 \\angle DFA=\\angle DCA+\\angle DBA.\n$$\n\nLet $K$ be the circumcenter of triangle $A B D$. Prove that $K E=K F$.\n"
@title "USA TSTST 2022 P7 · Read each angle average at a diagonal midpoint"
@layer sides [visible=true]
@layer result [visible=false]
@layer us [visible=false]
@layer vs [visible=false]
@layer iso [visible=false]
@layer pair [visible=false]
@layer left [visible=false]
@layer right [visible=false]
@view read [layers=main,sides,-result,-us,-vs,-iso,-pair,-left,-right] [ask="At the intersection M of the diagonals, which angle is twice ∠AEB?"] [note="Since AD∥BC, ∠ACB=∠DAC. Now ∠ADB+∠DAC=∠ADM+∠DAM=∠AMB. Similarly ∠DCA+∠DBA=∠AMD, twice ∠DFA."]
@view half [layers=main,-sides,-result,-us,-vs,iso,-pair,-left,-right] [ask="We have 2∠AEB=∠AMB. Choose S on ray MC with MS=MB. Why can S replace E on the circle through A and B?"] [note="In triangle SMB the apex angle at M is 180°−∠AMB, so ∠ASB=∠MSB=∠AMB/2. E and S are on the same side of AB. Thus A,B,S,E are concyclic, allowing S=E at C."]
@view other [layers=main,-sides,-result,-us,-vs,iso,pair,-left,-right] [ask="M also satisfies MS=MD. Which second circle must pass through S, and what can we compare at C?"] [note="The same argument gives ∠DSA=∠AMD/2=∠DFA. Therefore S lies on (ADF). The circles share the line AS as radical axis, so C has equal powers with respect to them, even if C=S."]
@view power [layers=main,-sides,-result,us,-vs,iso,pair,left,-right] [ask="C has equal powers in the two circles. Let U be the centre of (ABE). Why is CU²−EU² equal to CK²−EK²?"] [note="K and U lie on the perpendicular bisector of AB, which is perpendicular to CE. Moving the reference point along this line leaves the difference of squared distances to C and E unchanged. Equivalently subtract the two expressions and get twice the dot product of KU and CE. If C=E or K=U the identity is immediate."]
@view compare [layers=main,-sides,-result,us,vs,iso,pair,left,right] [ask="With V the centre of (ADF), we also have CV²−FV²=CK²−FK². What does equality of powers now prove?"] [note="Both sides reduce to CK² minus one squared distance from K. Cancelling CK² gives EK²=FK², hence KE=KF. This uses KV perpendicular to CF whenever C and F are distinct."]
@view check [layers=main,sides,result,-us,-vs,-iso,-pair,-left,-right] [ask="We obtained KE=KF without introducing second intersections on the sides. Does the argument require S on the segment MC?"] [note="No. If MB>MC, S lies beyond C. It remains on ray MC, and the base angles of the two isosceles triangles and the comparison of powers still hold."]
# Two angle averages in a parallelogram
# Source: https://web.evanchen.cc/exams/TSTST-2022.pdf

A = (-4, 0)
B = (4, 0)
D = (0.5, 7.75)
C = translate(D, A, B)
q = polygon(A, B, C, D)
ac = segment(A, C) [color=gray, dash=dashed]
bd = segment(B, D) [color=gray, dash=dashed]
α = (angle(A, D, B)+angle(A, C, B))/2
β = (angle(D, C, A)+angle(D, B, A))/2
G = midpoint(A, B) [hidden]
N = midpoint(D, A) [hidden]
U = rotate(divide(G, B, cos(α)/sin(α)), G, 90) [color=teal, layers=us]
V = rotate(divide(N, A, cos(β)/sin(β)), N, 90) [color=blue, layers=vs]
E = intersect(circle(U, A), segment(C, D), near(C))
F = intersect(circle(V, D), segment(B, C), near(B))
ae = segment(A, E) [color=teal, layers=sides]
be = segment(B, E) [color=teal, layers=sides]
df = segment(D, F) [color=blue, layers=sides]
af = segment(A, F) [color=blue, layers=sides]
K = circumcenter(A, B, D)
ke = segment(K, E) [color=purple, layers=result]
kf = segment(K, F) [color=purple, layers=result]

M = midpoint(A, C) [color=orange]

S = divide(M, C, dist(M, B)/dist(M, C)) [color=orange, layers=iso]
ms = segment(M, S) [color=orange, layers=iso]
sb = segment(S, B) [color=teal, layers=iso]
sd = segment(S, D) [color=blue, layers=iso]
claim MS = MB
claim MS = MD

u = circumcircle(A, B, E) [color=teal, layers=pair]
v = circumcircle(A, D, F) [color=blue, layers=pair]
claim on(S, u)
claim on(S, v)
claim KE = KF

ku = segment(K, U) [color=teal, layers=left]
cdline = line(C, D) [color=teal, dash=dashed, layers=left]
claim perpendicular(ku, cdline)

kv = segment(K, V) [color=blue, layers=right]
cbline = line(C, B) [color=blue, dash=dashed, layers=right]
claim perpendicular(kv, cbline)
