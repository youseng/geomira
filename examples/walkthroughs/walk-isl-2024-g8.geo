@version 2
@writeup "## ISL 2024 G8\n\nLet $ABC$ be a triangle with $AB<AC<BC$, and let $D$ be a point in the interior of segment $BC$. Let $E$ be a point on the circumcircle of triangle $ABC$ such that $A$ and $E$ lie on opposite sides of line $BC$ and $\\angle BAD=\\angle EAC$. Let $I$, $I_B$, $I_C$, $J_B$, and $J_C$ be the incentres of triangles $ABC$, $ABD$, $ADC$, $ABE$, and $AEC$, respectively.\n\nProve that $I_B$, $I_C$, $J_B$, and $J_C$ are concyclic if and only if $AI$, $I_BJ_C$, and $J_BI_C$ concur.\n"
@title "ISL 2024 G8 · Linking two tests for four incenters"
@layer original [visible=true]
@layer marks [visible=false]
@layer fixed [visible=false]
@layer edge [visible=false]
@layer diagonals [visible=false]
@layer axis [visible=false]
@layer parallel [visible=false]
@layer touch [visible=false]
@layer circle [visible=false]
@view step_1 [layers=main,original,-marks,-fixed,-edge,-diagonals,-axis,-parallel,-touch,-circle] [ask="Here U,V denote I_B,I_C and W,Z denote J_B,J_C. Which two circles through A and I must contain W and Z?"] [note="Look for circles independent of D. We have ∠AWB = 90° + ∠AEB/2 = 90° + ∠ACB/2 = ∠AIB. Thus W is on (AIB), and similarly Z is on (AIC). Let these circles meet BC again at P and Q respectively. The centers are the arc midpoints of AB opposite C and AC opposite B on (ABC), each equidistant from the endpoints and I by angle bisection. Reflecting A across CI or BI therefore gives P or Q. So CP = CA and BQ = BA. The side inequalities and BA + CA > BC imply the order B,P,Q,C."]
@view step_2 [layers=main,original,marks,fixed,-edge,-diagonals,-axis,-parallel,-touch,-circle] [ask="W lies on (AIB) and Z on (AIC). How does the similarity ABE → ADC put W on PV?"] [note="The angles BAE and DAC agree by subtraction, and ∠AEB = ∠ACD. Hence the direct similarity centered at A takes B to D and their incenters W to V. It follows that triangles AWV and ABD are directly similar too, since the angle at A and the ratios AV/AW = AD/AB agree. Therefore ∠VWA = ∠DBA = ∠PWA in directed angles, using cyclic ABWP. Thus P,W,V are collinear. If W = P, the collinearity is immediate, and ∠VPA = ∠PBA makes PV tangent to (AIB) at P by the same similarity. Symmetrically Q,Z,U are collinear, with QU tangent to (AIC) if Q = Z."]
@view step_3 [layers=main,-original,marks,-fixed,edge,diagonals,axis,-parallel,-touch,-circle] [ask="Put X = PV ∩ QU and F = AI ∩ BC. Why is X inside IBC, and what dilation about F takes P,Q to C,B?"] [note="The two incenters U,V lie inside segments BI,CI because their triangles share the angles at B,C with ABC and their bisectors from A lie on opposite sides of AI. Around the boundary of IBC the endpoints U,P,Q,V alternate between the chords UQ and PV. Thus X is interior. By angle bisection BF/FC = AB/AC = BQ/CP. So BQ/BF = CP/CF > 1, where the inequality uses BQ + CP > BC. Subtract 1 to get FQ/BF = FP/CF, with P,F,Q in order. The dilation has factor −FC/FP = −FB/FQ."]
@view step_4 [layers=main,-original,marks,-fixed,edge,diagonals,axis,parallel,-touch,-circle] [ask="The dilation about F sends P,Q to C,B. Follow it by one about I sending B to U. When does X lie on AI?"] [note="Let the second dilation take C to V′. The composite has negative scale, so its center X′ is finite. It maps the line FI to itself, hence its center lies there. Also X′ lies on QU and PV′, the joins of corresponding points. Thus V = V′ gives X = X′ on AI. Conversely if X is on AI it equals X′ since QU meets AI only once. Hence CI meets PX at V = V′. This says exactly that X lies on AI if and only if UV ∥ BC."]
@view step_5 [layers=main,-original,marks,fixed,-edge,diagonals,axis,parallel,-touch,-circle] [ask="Assume X is on AI, so UV ∥ BC. What do the powers of X in the two circles say about U,V,W,Z?"] [note="Use directed lengths on PV and QU. Powers in (AIB) and (AIC) give XP·XW = XA·XI = XQ·XZ. A repeated point in either product gives the tangent square. Parallelism gives XV/XP = XU/XQ by similar triangles. Multiply to get XV·XW = XU·XZ. The converse of the intersecting chords theorem puts U,V,W,Z on a circle. This handles the forward implication from concurrence."]
@view step_6 [layers=main,-original,marks,fixed,edge,diagonals,-axis,-parallel,touch,-circle] [ask="For the converse, compare ∠IWV with ∠IBC. What do (IWV), (IZU) and (IBC) share?"] [note="Since V lies on IC and ∠IWV = ∠IWP = ∠IBP = ∠IBC, the tangent–chord theorem gives the same tangent at I for (IWV) and (IBC). Likewise ∠IZU = ∠IZQ = ∠ICQ = ∠ICB gives the same tangent for (IZU). When P = W or Q = Z, the corresponding angle at W or Z follows from the tangent–chord theorem there. The radical axis of distinct tangent circles is their common tangent."]
@view step_7 [layers=main,-original,marks,-fixed,edge,diagonals,-axis,-parallel,touch,circle] [ask="Assume U,V,W,Z are cyclic. If their circle missed I, what would the three radical axes force X to do?"] [note="Then (IWV) and (IZU) are distinct, since a common circle would already contain I and all four points. Their radical axes with the four-point circle would be WV and ZU. At X those two axes meet, so X has equal powers to all three circles and must be on the common tangent at I. This is impossible because X is interior to triangle IBC and hence strictly inside its circumcircle. Thus I lies on the four-point circle."]
@view step_8 [layers=main,-original,marks,-fixed,edge,diagonals,axis,parallel,touch,circle] [ask="Now (IUV) is tangent to (IBC) at I. How does that recover concurrence? Where was B,P,Q,C order essential?"] [note="The two tangent circles are related by a dilation at I. On IB and IC this takes B to U and C to V, so UV ∥ BC. By the earlier dilation criterion X lies on AI. Since X also lies on WV and UZ, the required lines concur. The endpoint order kept X inside IBC, ruling out the extra radical-axis possibility."]
# Four incentres and an isogonal pair

A = (-32/29, 2288/435)
B = (-4, 0)
C = (4, 0)
abc = polygon(A, B, C)
bc = segment(B, C)
D = on(bc, 137/290) [layers=original]
w = circumcircle(A, B, C) [color=gray, layers=original]
E = intersect(reflect(line(A, D), bisector(B, A, C)), w, other(A)) [layers=original]
s_1 = segment(A, D) [color=gray, layers=original]
s_2 = segment(A, E) [color=gray, layers=original]
s_3 = segment(B, E) [color=gray, layers=original]
s_4 = segment(C, E) [color=gray, layers=original]
I = incenter(A, B, C)
I_B = incenter(A, B, D) [color=blue, label="U"]
I_C = incenter(A, D, C) [color=blue, label="V"]
J_B = incenter(A, B, E) [color=teal, label="W", label_angle=160, label_dist=6]
J_C = incenter(A, E, C) [color=teal, label="Z", label_angle=195, label_dist=6]
u = line(A, I) [hidden]
v = line(I_B, J_C) [hidden]
z = line(J_B, I_C) [hidden]

P = intersect(line(B, C), circumcircle(A, I, B), other(B)) [color=orange, label_angle=335, label_dist=9, layers=marks]
Q = intersect(line(B, C), circumcircle(A, I, C), other(C)) [color=purple, layers=marks]

apb = arc(A, I, B) [color=orange, layers=fixed]
aqc = arc(A, I, C) [color=purple, layers=fixed]

c_BI = segment(B, I) [color=blue, layers=edge]
c_CI = segment(C, I) [color=blue, layers=edge]

X = intersect(v, z) [color=purple, label_angle=180, label_dist=6, layers=diagonals]
pv = segment(P, I_C) [color=orange, layers=diagonals]
qu = segment(Q, I_B) [color=purple, layers=diagonals]

F = intersect(u, line(B, C)) [color=purple, label_angle=205, label_dist=8, layers=axis]
af = segment(A, F) [color=purple, layers=axis]

c_I_BI_C = segment(I_B, I_C) [color=orange, layers=parallel]

commonTangent = tangent(I, circumcircle(I, B, C)) [color=orange, layers=touch]

smallRing = circumcircle(I_B, I_C, J_B) [color=teal, layers=circle]
