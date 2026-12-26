@version 2
@writeup "## IMO 2012 P1\n\nGiven triangle $ABC$ the point $J$ is the centre of the excircle opposite the vertex $A$. This excircle is tangent to the side $BC$ at $M$, and to the lines $AB$ and $AC$ at $K$ and $L$, respectively. The lines $LM$ and $BJ$ meet at $F$, and the lines $KM$ and $CJ$ meet at $G$. Let $S$ be the point of intersection of the lines $AF$ and $BC$, and let $T$ be the point of intersection of the lines $AG$ and $BC$.\n\nProve that $M$ is the midpoint of $ST$.\n\n(The excircle of $ABC$ opposite the vertex $A$ is the circle that is tangent to the line segment $BC$, to the ray $AB$ beyond $B$, and to the ray $AC$ beyond $C$.)\n"
@title "IMO 2012 P1 · Reflecting the two tangent lengths"
@layer outer [visible=true]
@layer radii [visible=false]
@layer ring [visible=false]
@layer angles [visible=false]
@layer compare [visible=false]
@layer mirrors [visible=false]
@layer ends [visible=false]
@view step_1 [layers=main,outer,-radii,-ring,-angles,-compare,-mirrors,-ends] [ask="Since AK = AL, try to match SM with AK. Reflection in BJ swaps K and M. Where would A need to go?"] [note="BK and BM are tangents from B, and JK and JM are equal radii. Thus BJ is the perpendicular bisector of KM. It swaps the lines AB and BC. The reflection would send A to S if AS were perpendicular to BJ. Because F lies on both lines, this means we want ∠AFJ = 90°."]
@view step_2 [layers=main,-outer,radii,-ring,-angles,-compare,-mirrors,-ends] [ask="To show ∠AFJ = 90°, look at the circle with diameter AJ. Which two contacts already lie on it?"] [note="The radius at a tangent point is perpendicular to the tangent, so ∠AKJ and ∠ALJ are right. Thus K,L lie on the circle with diameter AJ. To include F, compare the angles subtended by LJ at F and A."]
@view step_3 [layers=main,-outer,-radii,ring,angles,-compare,-mirrors,-ends] [ask="Write α,β,γ for the angles at A,B,C. What angles do BJ and ML make with the base BC?"] [note="BJ bisects the external angle KBM, so ∠MBJ = 90° − β/2. Also CM = CL, and ∠MCL = 180° − γ because L lies beyond C. Thus ∠CML = γ/2. The two lines slope to the same side of the base when measured from B toward C, so their angle difference is α/2."]
@view step_4 [layers=main,-outer,-radii,ring,-angles,compare,-mirrors,-ends] [ask="How does ∠LFJ = 90° − β/2 − γ/2 put F on the diameter circle? What is the matching fact for G?"] [note="The difference is α/2 = ∠LAJ, since AJ bisects the angle at A. In directed angles the turns from FL to FJ and from AL to AJ agree, proving cyclic ALJF. Likewise ∠KGJ = ∠KAJ gives G on the same circle. Hence AF ⟂ BJ and AG ⟂ CJ."]
@view step_5 [layers=main,outer,-radii,ring,-angles,-compare,mirrors,-ends] [ask="AF ⟂ BJ. Reflect across BJ. Which points correspond to A and K, and which segments have equal lengths?"] [note="Reflection fixes F, preserves AF and swaps the lines AB and BC. Therefore A goes to their corresponding intersection S on BC, and K goes to M. This gives SM = AK. It also shows F is the midpoint of AS."]
@view step_6 [layers=main,outer,-radii,-ring,-angles,-compare,-mirrors,ends] [ask="The first mirror gives SM = AK. How does the second give MT, and why are S and T on opposite sides of M?"] [note="Reflection across CJ takes A to T and L to M, giving MT = AL. Since AK = AL, we have SM = MT. The ray BA opposite BK reflects to the ray opposite BM, putting S beyond B. Likewise T lies beyond C. Thus M is the midpoint of ST."]
# Three contacts of an excircle

A = (-1.75, 5)
B = (-4, 0) [label_angle=205, label_dist=12]
C = (4, 0) [label_angle=30, label_dist=10]
abc = polygon(A, B, C)
J = excenter(A, B, C)
w = excircle(A, B, C) [color=blue]
M = foot(J, B, C)
K = foot(J, A, B)
L = foot(J, A, C)
s_1 = segment(A, K) [color=gray]
s_2 = segment(A, L) [color=gray]
F = intersect(line(L, M), line(B, J))
G = intersect(line(K, M), line(C, J))
s_3 = segment(L, F) [color=teal]
s_4 = segment(F, J) [color=teal]
s_5 = segment(K, G) [color=purple]
s_6 = segment(G, J) [color=purple]
S = intersect(line(A, F), line(B, C)) [layers=outer]
T = intersect(line(A, G), line(B, C)) [layers=outer]
u = line(A, F) [color=teal, layers=outer]
v = line(A, G) [color=purple, layers=outer]
m = line(B, C) [color=gray]

c_JK = segment(J, K) [color=orange, layers=radii]
c_JL = segment(J, L) [color=orange, layers=radii]
c_AJ = segment(A, J) [color=orange, layers=radii]
r_AKJ = mark_right(A, K, J) [color=orange, layers=radii]
r_ALJ = mark_right(A, L, J) [color=orange, layers=radii]

diam = diameter_circle(A, J) [color=orange, layers=ring]
aj = segment(A, J) [color=orange, layers=ring]

m_MBJ = mark_angle(M, B, J) [color=orange, layers=angles]
m_CML = mark_angle(C, M, L) [color=orange, layers=angles]

m_LFJ = mark_angle(L, F, J) [color=orange, layers=compare]
m_LAJ = mark_angle(L, A, J) [color=orange, layers=compare]
c_AF = segment(A, F) [color=blue, layers=compare]
c_AG = segment(A, G) [color=blue, layers=compare]

r_AFJ = mark_right(A, F, J) [color=teal, layers=mirrors]
r_AGJ = mark_right(A, G, J) [color=teal, layers=mirrors]
c_AK = segment(A, K) [color=orange, layers=mirrors]
c_SM = segment(S, M) [color=orange, layers=mirrors]

end_SM = segment(S, M) [color=orange, layers=ends]
end_MT = segment(M, T) [color=orange, layers=ends]
end_AK = segment(A, K) [color=blue, layers=ends]
end_AL = segment(A, L) [color=blue, layers=ends]
