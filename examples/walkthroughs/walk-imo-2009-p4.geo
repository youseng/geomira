@version 2
@writeup "## IMO 2009 P4\n\nLet $ABC$ be a triangle with $AB = AC$. The angle bisectors of $\\angle CAB$ and $\\angle ABC$ meet the sides $BC$ and $CA$ at $D$ and $E$, respectively. Let $K$ be the incentre of triangle $ADC$. Suppose that $\\angle BEK = 45^\\circ$. Find all possible values of $\\angle CAB$.\n"
@title "IMO 2009 P4 · A reflected 45° angle"
@layer given [visible=true]
@layer inner [visible=false]
@layer image [visible=false]
@layer ring [visible=false]
@layer mirror [visible=false]
@layer equilateral [visible=false]
@view start [layers=main,given,-inner,-image,-ring,-mirror,-equilateral] [ask="Write β for either base angle. Which two 45° angles can we get at D without using the given angle at E?"] [note="By symmetry AD bisects BC perpendicularly. The incenter K is on the internal bisector of ∠ADC. Hence ∠ADK = ∠KDC = 45°. We need to transfer this fixed angle to the side AC, to compare it with ∠BEK."]
@view reflect [layers=main,given,inner,-image,-ring,-mirror,-equilateral] [ask="Set I = AD ∩ BE. Why do I and K both lie on the angle bisector at C, and where does it reflect D?"] [note="I is the incenter of ABC. Since CD points along CB, the C-bisector for ADC is the same line CI. It contains K, with K between I and C. Reflection across CI sends D to the foot F from I to AC, because ID is perpendicular to BC."]
@view equal [layers=main,given,inner,image,-ring,-mirror,-equilateral] [ask="Reflection gives ∠IFK = ∠IDK = 45°, and we know ∠IEK = 45°. If E = F, why does BA = BC? Does this give a solution?"] [note="Then BE is perpendicular to AC as well as bisecting the angle at B, so BA = BC. Combined with BA = AC, this gives an equilateral triangle and vertex angle 60°. Conversely in that triangle the altitude BE goes through F, so the reflected angle gives the required 45°."]
@view circle [layers=main,given,inner,image,ring,-mirror,-equilateral] [ask="For E ≠ F, why are I,K,E,F cyclic? Which angle at I must then be 45° or 135°?"] [note="Both E and F lie on AC on the same side of IK. Their equal angles subtend IK, so all four points are cyclic. The chord KE makes ∠KIE equal or supplementary to ∠KFE. Since IF ⟂ AC and ∠IFK = 45°, the angle ∠KFE itself is 45° or 135°."]
@view base [layers=main,given,inner,image,-ring,-mirror,-equilateral] [ask="∠KIE is 45° or 135°. Express it in terms of β. Which possibility survives?"] [note="The triangle BIC has two base angles β/2, so ∠BIC = 180° − β. Ray IE is opposite IB and ray IK follows IC. Thus ∠KIE = β < 90°, forcing β = 45° and the angle at A to be 90°. We must verify this candidate."]
@view verify [layers=main,given,inner,-image,-ring,mirror,-equilateral] [ask="For the 90° candidate, why does AK reflect I to E? Compare ∠AIE and ∠AEI."] [note="Each is 67.5°. For ∠AIE use AD ⟂ BC and the half-angle 22.5° at B. For ∠AEI use triangle ABE. Hence AI = AE. As AK bisects ∠IAE, reflection in AK swaps I,E and fixes K. This gives ∠BEK = ∠IEK = ∠EIK = 45°."]
@view check [layers=main,-given,-inner,-image,-ring,-mirror,equilateral] [ask="Here is the 60° case. Which two points coincide, and why would insisting on four distinct points miss this solution?"] [note="E and F coincide, so the four-point circle argument does not apply. The first reflection still gives 45°. The two realizable answers are 60° and 90°."]
B = (-4, 0)
C = (4, 0)
D = midpoint(B, C)

A = rotate(C, D, 90) [layers=given]
abc = polygon(A, B, C) [layers=given]
E = intersect(bisector(A, B, C), segment(A, C)) [layers=given]
K = incenter(A, D, C) [layers=given]
ad = segment(A, D) [color=teal, layers=given]
be = segment(B, E) [color=teal, layers=given]
ek = segment(E, K) [color=blue, layers=given]
givenAngle = mark_angle(B, E, K) [color=blue, layers=given]

I = incenter(A, B, C) [color=orange, layers=inner]
ci = segment(C, I) [color=orange, layers=inner]
dk = segment(D, K) [color=orange, layers=inner]

F = foot(I, A, C) [color=purple, layers=image]
ifoot = segment(I, F) [color=purple, layers=image]
fk = segment(F, K) [color=purple, layers=image]

aux = circle(I, K, E) [color=orange, dash=dashed, layers=ring]

axis = line(A, K) [color=purple, dash=dashed, layers=mirror]

A_2 = rotate(C, B, 60) [label="A", layers=equilateral]
q = polygon(A_2, B, C) [layers=equilateral]
E_2 = intersect(bisector(A_2, B, C), segment(A_2, C)) [label="E = F", layers=equilateral]
K_2 = incenter(A_2, D, C) [label="K", layers=equilateral]
I_2 = incenter(A_2, B, C) [label="I", layers=equilateral]
a2d = segment(A_2, D) [color=teal, layers=equilateral]
be2 = segment(B, E_2) [color=teal, layers=equilateral]
e2k = segment(E_2, K_2) [color=blue, layers=equilateral]
ci2 = segment(C, I_2) [color=orange, layers=equilateral]
dk2 = segment(D, K_2) [color=orange, layers=equilateral]
again = mark_angle(B, E_2, K_2) [color=blue, layers=equilateral]
