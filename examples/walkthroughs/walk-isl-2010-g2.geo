@version 2
@writeup "## ISL 2010 G2\n\nPoint $P$ lies inside triangle $ABC$. Lines $AP$, $BP$, $CP$ meet the circumcircle of $ABC$ again at points $K$, $L$, $M$, respectively. The tangent to the circumcircle at $C$ meets line $AB$ at $S$.\n\nProve that $SC=SP$ if and only if $MK=ML$.\n"
@title "ISL 2010 G2 · A tangent hides an Apollonius circle"
@layer first [visible=false]
@layer second [visible=false]
@layer tangent [visible=false]
@layer locus [visible=false]
@layer final [visible=false]
@view read [layers=main,-first,-second,-tangent,-locus,-final] [ask="What if you could express ML/MK by using P and the original triangle alone? Which triangles can help eliminate K?"] [note="The picture illustrates equality. Start with an arbitrary interior point P. Intersecting chords at P suggest triangles PKM and PCA. Their angles at P are vertical, and their other angles follow from the chords on the given circle. Name the correspondence aloud before writing lengths."]
@view first [layers=main,first,-second,-tangent,-locus,-final] [ask="PKM ∼ PCA gives PM/MK = PA/CA. Which triangle plays the same role when K is replaced by L?"] [note="Here ∠PKM is the angle AKM subtending AM, so it is ∠PCA. Likewise PLM ∼ PCB, giving ML/PM = CB/PB. Multiplying eliminates the common distance PM."]
@view second [layers=main,-first,second,-tangent,-locus,-final] [ask="Now ML/MK = (CB/CA)(PA/PB). What locus of P would make this ratio exactly 1?"] [note="It becomes 1 precisely when PA/PB = CA/CB. This is a constant ratio, so think of an Apollonius circle through C. We still have to show that its centre is S."]
@view tangent [layers=main,-first,-second,tangent,-locus,-final] [ask="Tangency gives SA·SB = SC². For any point T, what cancels in SB·TA² − SA·TB² when the cosine rule is used at S?"] [note="S is outside AB and A,B are on the same ray from S. The identical cross terms cancel. The result is (SB − SA)(ST² − SA·SB). Since S is finite and A ≠ B, SA and SB differ. Try T = C before T = P."]
@view locus [layers=main,-first,-second,tangent,locus,-final] [ask="At T = C the difference vanishes. Thus CA²/CB² = SA/SB. What does the same calculation at P now tell us?"] [note="PA/PB = CA/CB exactly when SB·PA² = SA·PB². By the identity, that is exactly when SP² = SA·SB = SC². Both lengths are positive. All steps can be reversed."]
@view finish [layers=main,-first,-second,-tangent,locus,final] [ask="So SC = SP and MK = ML are equivalent. If P were off the orange circle, what would happen to the chord lengths?"] [note="The product of the two similarities and the squared-distance identity are both equivalences. In the converse direction the equal chords force the same radius. The line AB places the centre, and tangency fixes the radius."]
# Three cevians and the tangent at C

A = (3, 4.5)
B = (-4, 0)
C = (4, 0)
abc = polygon(A, B, C)
Γ = circumcircle(A, B, C) [color=blue, label="Γ", label_angle=90, label_dist=16]
S = intersect(tangent(C, Γ), line(A, B))
P = on(circle(S, C), 226)
K = intersect(line(A, P), Γ, other(A))
L = intersect(line(B, P), Γ, other(B))
M = intersect(line(C, P), Γ, other(C))
s_1 = segment(A, K) [color=gray]
s_2 = segment(B, L) [color=gray]
s_3 = segment(C, M) [color=gray]
s_4 = segment(S, B) [color=teal]
s_5 = segment(S, C) [color=teal]
s_6 = segment(S, P) [color=teal]
s_7 = segment(M, K) [color=purple]
s_8 = segment(M, L) [color=purple]
a = mark_segment(S, C)
b = mark_segment(S, P)

a1 = polygon(P, K, M) [color=purple, layers=first]
a2 = polygon(P, C, A) [color=orange, layers=first]

b1 = polygon(P, L, M) [color=purple, layers=second]
b2 = polygon(P, C, B) [color=orange, layers=second]

as1 = segment(S, A) [color=orange, layers=tangent]
as2 = segment(S, C) [color=purple, layers=tangent]
arc = segment(S, P) [color=blue, layers=tangent]

ratio = circle(S, C) [color=orange, dash=dashed, layers=locus]

chords = polygon(K, L, M) [color=purple, layers=final]
ra = segment(P, A) [color=teal, layers=final]
rb = segment(P, B) [color=teal, layers=final]

claim SC = SP
claim MK = ML
