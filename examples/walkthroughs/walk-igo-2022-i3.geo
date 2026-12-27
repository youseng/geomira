@version 2
@writeup "## IGO 2022 Intermediate P3\n\nLet $O$ be the circumcenter of triangle $ABC$. Arbitrary points $M$ and $N$ lie on the sides $AC$ and $BC$, respectively. Points $P$ and $Q$ lie in the same half-plane as point $C$ with respect to the line $MN$, and satisfy $\\triangle CMN \\sim \\triangle PAN \\sim \\triangle QMB$ (in this exact order). Prove that $OP=OQ$.\n"
# Explore with M, N. Keep the indicated order, incidences and nondegenerate cuts. Reset to the opening for the prompts.
@title "IGO 2022 Intermediate P3 · A reflected chord direction"
@layer turn [visible=false]
@layer first [visible=false]
@layer other [visible=false]
@layer mirror [visible=false]
@layer radii [visible=false]
@layer foot [visible=false]
@layer finish [visible=false]
@view start [layers=main,-turn,-first,-other,-mirror,-radii,-foot,-finish] [ask="At N there are two ways to draw an angle of size ∠MNC starting from NA. Which can place P on the required side of MN?"] [note="Let γ = ∠MNC and δ = ∠MNA. Ray NM lies between NA and NC. Turning NA away from NC through γ would put NP on the wrong side of MN, since δ+γ = ∠ANC < 180°. Thus the turn from NA to NP is the same as from NM to NC."]
@view turn [layers=main,turn,-first,-other,-mirror,-radii,-foot,-finish] [ask="The two turns at N agree. Why does one rotation and dilation about N send M to C and A to P? Where does MA go?"] [note="The order of the similarity gives NP/NA = NC/NM. Thus the turn already found, followed by dilation of factor CN/MN about N, sends both endpoints as claimed. It takes the vector MA to CP, so CP = AM·CN/MN. The direction is that of CA turned outwards by γ."]
@view other [layers=main,turn,first,-other,-mirror,-radii,-foot,-finish] [ask="CP = AM·CN/MN. Now use the similarity fixing M. What are the length and direction of CQ?"] [note="As at N, the same-side condition selects the turn from MN to MC for the turn from MB to MQ. Its size β = ∠NMC is outward from the triangle on the other side. The scale is CM/MN, taking NB to CQ. Hence CQ = BN·CM/MN. The two outward turns and ∠ACB sum to 180°, so P,C,Q are collinear."]
@view direction [layers=main,-turn,first,other,mirror,-radii,-foot,-finish] [ask="Reflect M,N in the angle bisector at C to U,V. Why is the vector UV parallel to CP and pointing the same way?"] [note="The turn from CM to CP equals that from NM to NC. Reflection swaps the two rays at C and reverses turns, so the turn from CM to UV is also that from NM to NC. Write u,v for unit vectors toward A,B from C. Then UV = CN·u − CM·v. It has length MN, so w = (CN·u − CM·v)/MN is the unit direction toward P."]
@view project [layers=main,-turn,-first,-other,mirror,radii,-foot,-finish] [ask="Let u,v be unit vectors along CA,CB and o = CO as a vector. Find 2o·u and 2o·v. What is twice the projection along UV?"] [note="Expanding OA² = OC² gives 2o·u = AC. Likewise 2o·v = BC. Thus 2o·w = (AC·CN − BC·CM)/MN. To compare this with the distances to P and Q, split AC and BC at M and N."]
@view balance [layers=main,-turn,first,other,-mirror,radii,-foot,-finish] [ask="Twice the projection is (AC·CN − BC·CM)/MN. After cancellation, how does it compare with CP − CQ?"] [note="Substitute AC = AM+CM and BC = BN+CN. The products CM·CN cancel. This leaves (AM·CN − BN·CM)/MN = CP − CQ. Since the signed distances from C along w are CP and −CQ, the projection of O is at their average."]
@view finish [layers=main,-turn,first,other,-mirror,-radii,foot,finish] [ask="The foot from O is the midpoint K of PQ. Why does this give OP = OQ? What if one of M,N is a side endpoint?"] [note="The perpendicular bisector gives the equality, also when O = K. If M = A or N = B, the corresponding image P or Q equals C. The vector identities still hold with zero length and w defined by UV. If both coincide with C the equality is immediate. M = C or N = C cannot define triangle CMN."]
# Three similar triangles on the same side of a line

A = (-4, 0)
B = (4, 0)
C = (-0.5, 6)
abc = polygon(A, B, C)
O = circumcenter(A, B, C)
M = on(segment(A, C), 7/20)
N = on(segment(B, C), 11/20)
P = spiral(C, M, N, A, N)
Q = spiral(C, M, N, M, B)
u = polygon(C, M, N) [color=purple]
v = polygon(P, A, N) [color=blue]
w = polygon(Q, M, B) [color=teal]
op = segment(O, P) [color=gray, layers=finish]
oq = segment(O, Q) [color=gray, layers=finish]

nc = segment(N, C) [color=orange, width=2, layers=turn]
np = segment(N, P) [color=blue, width=2, layers=turn]
mnc = mark_angle(M, N, C) [color=orange, layers=turn]

ma = segment(M, A) [color=blue, width=3, layers=first]
cp = segment(C, P) [color=blue, width=3, layers=first]
mcp = mark_angle(M, C, P) [color=blue, layers=first]

nb = segment(N, B) [color=teal, width=3, layers=other]
cq = segment(C, Q) [color=teal, width=3, layers=other]
ncm = mark_angle(N, M, C) [color=teal, layers=other]
ncq = mark_angle(N, C, Q) [color=teal, layers=other]

l = bisector(A, C, B) [color=orange, dash=dashed, layers=mirror]
U = reflect(M, l) [color=purple, layers=mirror]
V = reflect(N, l) [color=purple, layers=mirror]
uv = segment(U, V) [color=purple, width=2, layers=mirror]

oa = segment(O, A) [color=orange, layers=radii]
ob = segment(O, B) [color=orange, layers=radii]
oc = segment(O, C) [color=orange, width=2, layers=radii]

K = midpoint(P, Q) [color=purple, layers=foot]
ok = segment(O, K) [color=purple, width=2, layers=foot]
r = mark_right(C, K, O) [color=purple, layers=foot]
