@version 2
@writeup "## IGO 2020 Elementary P2\n\nA parallelogram $ABCD$ is given ($AB \\neq BC$). Points $E$ and $G$ are chosen on the line $\\overline{CD}$ such that $\\overline{AC}$ is the angle bisector of both angles $\\angle EAD$ and $\\angle BAG$. The line $\\overline{BC}$ intersects $\\overline{AE}$ and $\\overline{AG}$ at $F$ and $H$, respectively. Prove that the line $\\overline{FG}$ passes through the midpoint of $HE$.\n"
@title "IGO 2020 Elementary P2 · Find the mirror before the midpoint"
@layer first [visible=false]
@layer second [visible=false]
@layer mirror [visible=false]
@layer end [visible=false]
@view start [layers=main,-first,-second,-mirror,-end] [ask="Hide the requested midpoint. If one reflection exchanged E with H and fixed F and G, what would follow?"] [note="The mirror would be FG, and the midpoint of HE would lie on it. But we should first find a different pair whose bisector is easier to locate. Look at the diagonal that bisects both angles."]
@view first [layers=main,first,-second,-mirror,-end] [ask="Why do the rays FA and FC make equal base angles in triangle AFC? Which lengths must agree?"] [note="The lines AD and CF are parallel. The angle bisector AC puts AE and AD at opposite equal angles to AC. Thus lines AF and CF meet AC at equal inclinations. The base angles in AFC are equal, giving FA = FC. Using inclinations avoids assuming F is between B and C."]
@view other [layers=main,first,second,-mirror,-end] [ask="Replace AD by AB. What is the second point on the perpendicular bisector of AC?"] [note="The same argument with AB ∥ CG and the bisector of ∠BAG gives GA = GC. Thus the mirror exchanging A and C contains G as well as F. If F = G it would be the intersection C of BC and CD, but C is off that bisector."]
@view swap [layers=main,-first,-second,mirror,-end] [ask="If A and C swap and F and G stay put, which lines are the images of AF and CG?"] [note="The reflected lines are CF and AG. Rather than compare four more angles, track their intersection. A reflection preserves incidence even when the meeting lies on an extension."]
@view finish [layers=main,-first,-second,mirror,end] [ask="Where must E = AF ∩ CG land? Why did we get more than the required midpoint?"] [note="It lands at CF ∩ AG = H. Therefore FG is the perpendicular bisector of EH as well as AC. The same fixed line finds the midpoint M and gives FE = FH and GE = GH."]
# A diagonal bisecting two angles

A = (0, 0)
B = (4, 0)
D = (-1.8, 6.3)
C = translate(B, A, D)
quad = polygon(A, B, C, D)
ac = segment(A, C) [color=teal, width=2]
cd = line(C, D) [hidden]
bc = line(B, C) [hidden]
E = intersect(cd, ray(A, reflect(D, line(A, C))))
G = intersect(cd, ray(A, reflect(B, line(A, C))))
F = intersect(bc, line(A, E))
H = intersect(bc, line(A, G))
ce = segment(C, E) [color=gray]
dg = segment(D, G) [color=gray]
bh = segment(B, H) [color=gray]
ae = segment(A, E) [color=blue]
gh = segment(G, H) [color=blue]
eh = segment(E, H) [color=gray, dash=dashed, layers=end]
M = midpoint(H, E) [label_angle=115, label_dist=12, layers=end]
fg = line(F, G) [color=purple, layers=mirror]

sAF = segment(A, F) [color=orange, layers=first]
sFC = segment(F, C) [color=orange, layers=first]

sAG = segment(A, G) [color=teal, layers=second]
sGC = segment(G, C) [color=teal, layers=second]

claim FA = FC
claim GA = GC
claim on(M, fg)
