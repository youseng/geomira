@version 2
@writeup "## IGO 2022 Advanced P1\n\nFour points $A$, $B$, $C$, and $D$ lie on a circle $\\omega$ such that $AB=BC=CD$. The tangent line to $\\omega$ at point $C$ intersects the tangent line to $\\omega$ at point $A$ and the line $AD$ at points $K$ and $L$. The circle $\\omega$ and the circumcircle of triangle $KLA$ intersect again at $M$. Prove that $MA=ML$.\n"
@title "IGO 2022 Advanced P1 · Find the mirror line through K"
@layer axis [visible=false]
@layer sides [visible=false]
@layer chase [visible=false]
@layer goal [visible=false]
@view start [layers=main,-axis,-sides,-chase,-goal] [ask="The target lengths are chords of (KLA). Which two angles at K would give their equality?"] [note="We want ∠AKM and ∠MKL equal modulo 180°. They subtend AM and ML. This shifts the question to the direction of KM, where the equal tangents may help."]
@view mirror [layers=main,axis,-sides,-chase,-goal] [ask="KA = KC and BA = BC. Which line already reflects KA onto KC?"] [note="The points K and B are both equidistant from A and C, hence KB is the perpendicular bisector of AC. Since KL is the tangent KC, it suffices to put M on that axis."]
@view chords [layers=main,axis,sides,-chase,-goal] [ask="To test M on KB, compare ∠KMA and ∠BMA. What parallel follows from the equal chords AB and CD?"] [note="The equal chords give equal successive arc steps from A to B and C to D. The steps go in the same direction, since reversing direction repeats a vertex. Thus ∠DAB = ∠CBA as ordinary base angles, giving AD ∥ BC. Equivalently, reflect across the perpendicular bisector of BC to swap A with D."]
@view chain [layers=main,-axis,sides,chase,-goal] [ask="With AD ∥ BC, follow ∠KMA to L. How does the tangent at C take that angle back to M?"] [note="Use directed angles modulo 180°. Cyclicity gives ∠KMA = ∠KLA. The parallel turns the latter into the angle from the tangent at C to CB. The tangent–chord theorem gives ∠CAB, equal to ∠BCA by AB = BC. Finally ∠BCA = ∠BMA by cyclicity. This proves K,M,B collinear. If M = B the collinearity already holds."]
@view finish [layers=main,axis,-sides,-chase,goal] [ask="M lies on the reflection axis KB. How do equal angles there give MA = ML even when L lies beyond C?"] [note="Reflection gives equal directed angles from KA to KM and KM to KL modulo 180°, independent of ray order. The corresponding chords of (KLA) have equal length. A useful habit is to compare lines first and use chord lengths at the end."]
# Three equal chords and two tangents

O = (0, 0) [hidden]
ω = circle(O, 4) [color=blue, label="ω"]
A = on(ω, 60)
B = on(ω, 110)
C = reflect(A, line(O, B))
D = reflect(B, line(O, C))
ab = segment(A, B)
bc = segment(B, C)
cd = segment(C, D)
a = mark_segment(A, B, 2)
b = mark_segment(B, C, 2)
c = mark_segment(C, D, 2)
t = tangent(C, ω)
K = intersect(t, tangent(A, ω))
ak = segment(A, K)
ad = line(A, D)
L = intersect(t, ad) [label_angle=165, label_dist=14]
u = circumcircle(K, L, A) [color=teal]
M = intersect(ω, u, other(A))
ma = segment(M, A) [color=purple, layers=goal]
ml = segment(M, L) [color=purple, layers=goal]

kb = line(K, B) [color=orange, width=2, layers=axis]

sbc = line(B, C) [color=teal, dash=dashed, layers=sides]
sad = segment(A, D) [color=teal, layers=sides]

km = segment(K, M) [color=orange, layers=chase]
mb = segment(M, B) [color=orange, layers=chase]
ca = segment(C, A) [color=gray, dash=dashed, layers=chase]
am = segment(A, M) [color=purple, layers=chase]
