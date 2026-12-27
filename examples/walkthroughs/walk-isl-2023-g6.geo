@version 2
@writeup "## ISL 2023 G6\n\nLet $ABC$ be an acute-angled triangle with circumcircle $\\omega$. A circle $\\Gamma$ is internally tangent to $\\omega$ at $A$ and also tangent to $BC$ at $D$. Let $AB$ and $AC$ intersect $\\Gamma$ at $P$ and $Q$ respectively. Let $M$ and $N$ be points on line $BC$ such that $B$ is the midpoint of $DM$ and $C$ is the midpoint of $DN$. Lines $MP$ and $NQ$ meet at $K$ and intersect $\\Gamma$ again at $I$ and $J$ respectively. The ray $KA$ meets the circumcircle of triangle $IJK$ at $X\\ne K$.\n\nProve that $\\angle BXP=\\angle CXQ$.\n"
@title "ISL 2023 G6 · Finding a midpoint on the long secant"
@layer setup [visible=true]
@layer axis [visible=false]
@layer link [visible=false]
@layer second [visible=false]
@layer triangles [visible=false]
@layer spiral [visible=false]
@layer contact [visible=false]
@layer cross [visible=false]
@view zoom [layers=main,setup,-axis,-link,-second,-triangles,-spiral,-contact,-cross] [ask="The circles touch at A. Which dilation sends B and C to P and Q, and where does the contact point D come from?"] [note="Shrink ω to Γ about A. It sends B to P and C to Q, so PQ ∥ BC. The preimage of D has tangent parallel to BC. It lies beyond D on ray AD and is the midpoint of the arc BC away from A. Hence AD bisects ∠BAC."]
@view centres [layers=main,setup,axis,-link,-second,-triangles,-spiral,-contact,-cross] [ask="PQ ∥ BC and AD bisects ∠BAC. Can two successive dilations send M, N to P, Q? Where must their centre K lie?"] [note="Halve about D to send M, N to B, C. Then shrink about A to P, Q. Their composite is a dilation of factor less than one. It preserves line AD, so its centre lies there. It is also on MP and NQ, hence is K. Thus D, K, A, X are collinear."]
@view cyclic [layers=main,setup,axis,link,-second,-triangles,-spiral,-contact,-cross] [ask="D, K, A, X line up. Can you pass ∠JXD through both circles to put J, X, N, D on one circle?"] [note="Use directed angles modulo 180°. We have ∠JXD = ∠JXK = ∠JIK = ∠JIP = ∠JQP = ∠JND. The first circle is IJK, the second is Γ, and the last step uses PQ ∥ DN. This gives the new cyclic quadrilateral."]
@view midpoint [layers=main,-setup,axis,-link,second,-triangles,-spiral,-contact,-cross] [ask="JXND is cyclic. Compare ∠DXN with ∠DAC. Since C bisects DN, what point bisects DX?"] [note="We get ∠DXN = ∠DJN = ∠DJQ = ∠DAQ = ∠DAC, so XN ∥ AC. The line through C parallel to XN meets DX at its midpoint A, giving AX = AD. This replaces a distant length by one inside ABC."]
@view ratios [layers=main,-setup,axis,-link,-second,triangles,-spiral,-contact,-cross] [ask="XN ∥ AC gives AX = AD. Which similar triangles show DC/DP = AX/AP?"] [note="Write α = ∠PAD = ∠DAC. By Γ and PQ ∥ BC, ∠ADP = ∠AQP = ∠ACB. Thus triangles APD and ADC are similar, giving DC/DP = AD/AP = AX/AP."]
@view spiral [layers=main,-setup,axis,-link,-second,triangles,spiral,contact,-cross] [ask="DC/DP = AX/AP. The tangent gives ∠PDB = α = ∠PAD. Which rotation and scaling about P map D and C to A and X?"] [note="Both ∠PDC and ∠PAX are 180° − α, since rays DC and DB are opposite, as are AX and AD. The length ratio gives similar triangles PDC and PAX by SAS, with the same orientation since P lies on the B side of DX and C on the other side. Thus the direct similarity centred at P taking D to A also takes C to X."]
@view angles [layers=main,-setup,axis,-link,-second,-triangles,spiral,contact,cross] [ask="The similarity sends PD to PA and PC to PX. What does that say about triangles PXC and PAD?"] [note="Its equal turns give ∠XPC = ∠APD, and its equal scale factors give PX/PC = PA/PD. By SAS the triangles are similar, so ∠PXC = ∠PAD = α. Interchanging the two sides gives ∠BXQ = α."]
@view subtract [layers=main,-setup,-axis,-link,-second,-triangles,-spiral,contact,cross] [ask="We have ∠PXC = ∠BXQ. Which angle contains both, and why may we subtract?"] [note="D lies on BC and A is the midpoint of DX, so A is inside XBC. P and Q on AB and AC are inside it too. Subtracting the two equal angles from ∠BXC gives ∠BXP = ∠CXQ."]
# An inscribed circle touching the base

A = (2, 7)
B = (-4, 0)
C = (4, 0)
abc = polygon(A, B, C)
ω = circumcircle(A, B, C) [color=blue, label="ω", label_angle=45, label_dist=10]
O = center(ω) [hidden]
T = intersect(perp(O, line(B, C)), ω, opposite_side(A, line(B, C))) [hidden]
D = intersect(line(A, T), line(B, C))
L = intersect(perp_bisector(A, D), perp(D, line(B, C))) [hidden]
Γ = circle(L, D) [color=teal, label="Γ", label_angle=225, label_dist=10]
P = intersect(line(A, B), Γ, other(A))
Q = intersect(line(A, C), Γ, other(A))
M = reflect(D, B)
N = reflect(D, C)
K = intersect(line(M, P), line(N, Q))
I = intersect(line(M, P), Γ, other(P))
J = intersect(line(N, Q), Γ, other(Q))
s_1 = segment(M, N) [color=gray]
s_2 = segment(M, K) [color=gray, layers=setup]
s_3 = segment(N, K) [color=gray, layers=setup]
v = circumcircle(I, J, K) [color=purple, layers=setup]
X = intersect(ray(K, A), v, other(K))
s_4 = segment(K, X) [color=purple]
s_5 = segment(X, B) [color=gray, dash=dashed, layers=cross]
s_6 = segment(X, P) [color=gray, dash=dashed, layers=contact]
s_7 = segment(X, C) [color=gray, dash=dashed, layers=contact]
s_8 = segment(X, Q) [color=gray, dash=dashed, layers=cross]

ad = segment(A, D) [color=orange, layers=axis]
pq = segment(P, Q) [color=orange, layers=axis]

ji = segment(J, I) [color=orange, layers=link]
jx = segment(J, X) [color=orange, layers=link]

newc = circumcircle(J, X, N) [color=orange, layers=second]
xn = segment(X, N) [color=orange, layers=second]
jd = segment(J, D) [color=orange, layers=second]

dp = segment(D, P) [color=teal, layers=triangles]
ra = mark_segment(D, A) [color=orange, layers=triangles]
rx = mark_segment(A, X) [color=orange, layers=triangles]

pc = segment(P, C) [color=teal, layers=spiral]
