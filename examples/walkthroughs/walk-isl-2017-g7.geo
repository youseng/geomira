@version 2
@writeup "## ISL 2017 G7\n\nA convex quadrilateral $ABCD$ has an inscribed circle with center $I$. Let $I_a$, $I_b$, $I_c$, and $I_d$ be the incenters of the triangles $DAB$, $ABC$, $BCD$, and $CDA$, respectively. Suppose that the common external tangents of the circles $AI_bI_d$ and $CI_bI_d$ meet at $X$, and the common external tangents of the circles $BI_aI_c$ and $DI_aI_c$ meet at $Y$.\n\nProve that $\\angle XIY=90^\\circ$.\n"
@title "ISL 2017 G7 · Two external bisectors from four circles"
@layer blue [visible=true]
@layer green [visible=true]
@layer xpoints [visible=true]
@layer ypoints [visible=true]
@layer xt [visible=true]
@layer yt [visible=true]
@layer pivot [visible=false]
@layer touch [visible=false]
@layer contact [visible=false]
@layer locate [visible=false]
@layer compare [visible=false]
@layer first [visible=false]
@layer second [visible=false]
@layer spokes [visible=false]
@view start [layers=main,blue,green,xpoints,ypoints,xt,yt,-pivot,-touch,-contact,-locate,-compare,-first,-second,-spokes] [ask="For now focus on the blue circles. To understand X, first try to locate the centers. What does equal tangency imply on AC?"] [note="The two incircles of ABC and ADC meet AC at distances (AB + AC − BC)/2 and (AD + AC − CD)/2 from A. By equal tangent lengths in the quadrilateral, AB + CD = AD + BC. Thus the two contact points coincide at T."]
@view contact [layers=main,-blue,-green,-xpoints,-ypoints,-xt,-yt,pivot,touch,-contact,-locate,-compare,-first,-second,-spokes] [ask="The shared contact T makes I_bI_d perpendicular to AC. Where must the line through the blue centers P and Q run?"] [note="Write P for the center of (A I_b I_d) and Q for the center of (C I_b I_d). Their common chord is I_bI_d. Thus PQ is its perpendicular bisector and runs parallel to AC. Next locate P using the angles at A."]
@view mirror [layers=main,blue,-green,-xpoints,-ypoints,-xt,-yt,pivot,-touch,contact,locate,-compare,-first,-second,-spokes] [ask="In triangle A I_b I_d, the altitude AT and radius AP are isogonal. Why does that put P on AI?"] [note="Measure ray directions u,v of AI_b, AI_d and c of AC inside the angle at A. The chord has direction c + 90°. By the tangent–chord theorem the tangent at A has direction u + v − (c + 90°), so AP has direction u + v − c modulo 180°. Since u and v bisect the two parts cut by AC, this is the mean of the directions of AB and AD. Thus P lies on AI. Likewise Q lies on CI."]
@view ratio [layers=main,blue,-green,-xpoints,-ypoints,-xt,-yt,-pivot,-touch,-contact,locate,compare,-first,-second,-spokes] [ask="P on AI, Q on CI and PQ ∥ AC give a dilation about I. If the blue radii are p and q, what is p/q?"] [note="The same signed factor λ carries A to P and C to Q. Hence p/q = PA/QC = IA/IC = IP/IQ by cancellation of the common factors |1 − λ| and |λ|. The centers are distinct and the radii positive. If A,I,C were collinear, reflection in AC would swap B and D and the green circles would have equal radii, ruling out a finite Y."]
@view external [layers=main,blue,-green,xpoints,-ypoints,xt,-yt,-pivot,-touch,-contact,locate,compare,first,-second,-spokes] [ask="The external tangents give XP/XQ = p/q = IP/IQ. Which angle bisector through I contains X?"] [note="By similar right triangles from X to either common tangent, X divides PQ externally in the radius ratio. The converse external angle bisector theorem in IPQ puts IX on the external bisector of ∠PIQ. This is also the external bisector of ∠AIC, even if the dilation reverses both rays."]
@view repeat [layers=main,-blue,green,xpoints,ypoints,-xt,yt,-pivot,-touch,-contact,-locate,-compare,first,second,spokes] [ask="IX externally bisects ∠AIC. Repeating with the green pair gives IY for ∠BID. How can we compare these bisectors?"] [note="Use the successive directions a,b,c,d of the rays IA,IB,IC,ID around I. The external bisector lines have directions (a + c)/2 + 90° and (b + d)/2 + 90° modulo 180°. Their difference is half the sum of the turns from IA to IB and IC to ID."]
@view finish [layers=main,-blue,-green,xpoints,ypoints,-xt,-yt,-pivot,-touch,-contact,-locate,-compare,first,second,spokes] [ask="The bisector angle is half of ∠AIB + ∠CID. Why is this sum 180°?"] [note="The triangle AIB gives ∠AIB = 180° − (∠A + ∠B)/2, since IA and IB bisect the quadrilateral angles. The triangle CID gives the same formula with C and D. The four interior angles sum to 360°, so the two turns add to 180°. Thus IX and IY are perpendicular."]
@view check [layers=main,blue,green,xpoints,ypoints,-xt,-yt,-pivot,-touch,-contact,-locate,-compare,first,second,-spokes] [ask="Could we finish using just the fact that IX and IY are angle bisectors, without specifying which ones?"] [note="No. Exchanging exactly one internal bisector for an external one changes the angle between the two lines by 90°. The two external tangent constructions guarantee we have made the same choice for both opposite pairs."]
# Common external tangents and four incentres

I = (0, 0) [label_angle=270, label_dist=5]
w = circle(I, 3) [color=gray, dash=dashed]
A = (-3.05, 1.54)
C = (3.31, -5.14)
a = tangent_from(A, w, orient(-)) [hidden]
d = tangent_from(A, w, orient(+)) [hidden]
b = tangent_from(C, w, orient(+)) [hidden]
c = tangent_from(C, w, orient(-)) [hidden]
B = intersect(a, b)
D = intersect(c, d)
q = polygon(A, B, C, D)
I_a = incenter(D, A, B) [label_angle=30, label_dist=13, layers=green]
I_b = incenter(A, B, C) [label_angle=115, label_dist=8]
I_c = incenter(B, C, D) [layers=green]
I_d = incenter(C, D, A) [label_angle=25, label_dist=11]
u = circumcircle(A, I_b, I_d) [color=blue, layers=blue]
v = circumcircle(C, I_b, I_d) [color=blue, layers=blue]
s = circumcircle(B, I_a, I_c) [color=teal, layers=green]
t = circumcircle(D, I_a, I_c) [color=teal, layers=green]
x_1 = tangent(u, v, along(-), orient(+)) [color=blue, dash=dashed, layers=xt]
x_2 = tangent(u, v, along(-), orient(-)) [color=blue, dash=dashed, layers=xt]
y_1 = tangent(s, t, along(-), orient(+)) [color=teal, dash=dashed, layers=yt]
y_2 = tangent(s, t, along(-), orient(-)) [color=teal, dash=dashed, layers=yt]
X = intersect(x_1, x_2) [layers=xpoints]
Y = intersect(y_1, y_2) [layers=ypoints]
s_1 = segment(X, I) [color=purple, layers=first]
s_2 = segment(I, Y) [color=purple, layers=second]

T = foot(I_b, A, C) [color=orange, label_angle=255, label_dist=5, layers=pivot]

tri1 = circle(I_b, foot(I_b, A, C)) [color=orange, dash=dashed, layers=touch]
tri2 = circle(I_d, foot(I_d, A, C)) [color=orange, dash=dashed, layers=touch]
ac = segment(A, C) [color=orange, layers=touch]
bd = segment(I_b, I_d) [color=orange, layers=touch]

av = segment(A, I_b) [color=orange, layers=contact]
aw = segment(A, I_d) [color=orange, layers=contact]
at = segment(A, T) [color=orange, layers=contact]
bd1 = segment(I_b, I_d) [color=orange, layers=contact]

P = center(u) [label_angle=65, label_dist=16, layers=locate]
Q = center(v) [layers=locate]
pq = segment(P, Q) [color=blue, layers=locate]
ai = segment(A, I) [color=orange, layers=locate]
ci = segment(C, I) [color=orange, layers=locate]

base = segment(A, C) [color=teal, layers=compare]

ia = segment(I, A) [color=orange, layers=spokes]
ib = segment(I, B) [color=orange, layers=spokes]
ic = segment(I, C) [color=orange, layers=spokes]
id = segment(I, D) [color=orange, layers=spokes]
