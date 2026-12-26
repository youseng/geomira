@version 2
@writeup "## EGMO 2019 P4\n\nLet $ABC$ be a triangle with incentre $I$. The circle through $B$ tangent to $AI$ at $I$ meets side $AB$ again at $P$. The circle through $C$ tangent to $AI$ at $I$ meets side $AC$ again at $Q$. Prove that $PQ$ is tangent to the incircle of $ABC$.\n"
@title "EGMO 2019 P4 · The excircle hidden in a smaller triangle"
@layer powers [visible=false]
@layer small [visible=false]
@layer large [visible=false]
@layer contact [visible=false]
@view step_1 [layers=main,-powers,-small,-large,-contact] [ask="Both auxiliary circles have the same tangent segment from A. What products of lengths must agree?"] [note="Power at A in the circle through B gives AB·AP = AI². The circle through C gives AC·AQ = AI² as well. Thus AP/AC = AQ/AB, with the directions of the two sides exchanged."]
@view step_2 [layers=main,powers,-small,-large,-contact] [ask="AP/AC = AQ/AB. What similarity takes ABC to AQP? What does it do to the bisector ray AI?"] [note="Reflect in AI and scale about A by k = AP/AC = AI²/(AB·AC). The map sends C to P and B to Q. It preserves the bisector ray. To explain the desired tangency to PQ, look for a circle tangent to BC whose centre will land on I."]
@view step_3 [layers=main,-powers,small,-large,-contact] [ask="Let J be the A-excentre of ABC. What relation between AI, AJ, AB and AC would give k·AJ = AI?"] [note="We need AI·AJ = AB·AC. J lies on the internal bisector ray at A and on the external bisector at C. Its circle is tangent to BC and to the extensions of AB and AC. If J maps to I, its circle becomes the incircle of ABC because it has centre I and touches the same sidelines through A."]
@view step_4 [layers=main,-powers,-small,large,-contact] [ask="Why is ∠AJC = ∠ABI? Compare the angles in ACJ with the bisector at B."] [note="In ACJ, the angle at A is A/2 and the angle at C is 90° + C/2, so ∠AJC = B/2 = ∠ABI. Also ∠BAI = ∠CAJ = A/2, hence ABI and AJC are similar in that order."]
@view step_5 [layers=main,-powers,small,large,-contact] [ask="The similarity gives AI/AC = AB/AJ. Where does the original reflection and scaling send the A-excentre?"] [note="Rearrange to AI·AJ = AB·AC. With k = AI²/(AB·AC) we obtain k·AJ = AI. The reflection fixes J, so the combined map takes J to I. It also sends the line BC to PQ."]
@view step_6 [layers=main,-powers,-small,-large,contact] [ask="The circle centred at J touches BC. Why is its image exactly the incircle of ABC, and where does it touch PQ?"] [note="Similarities preserve tangency. The image is centred at I and tangent to both lines AB and AC, so its radius is the inradius. Its contact point with PQ is the image of the perpendicular foot from J on BC, hence the foot from I on PQ. The excircle of AQP is the incircle we started with."]
# The tangent through the two second intersections

A = (-1.8, 5.8)
B = (-5, 0)
C = (5, 0)
abc = polygon(A, B, C)
I = incenter(A, B, C)
ω = incircle(A, B, C) [color=blue]
a = line(A, I) [color=gray, dash=dashed]
h = perp(I, a) [hidden]
U = intersect(h, perp_bisector(B, I)) [hidden]
V = intersect(h, perp_bisector(C, I)) [hidden]
ω_1 = circle(U, B) [color=teal]
ω_2 = circle(V, C) [color=purple]
P = intersect(ω_1, line(A, B), other(B))
Q = intersect(ω_2, line(A, C), other(C)) [label_angle=105, label_dist=11]
s = segment(P, Q) [color=orange]

pwr_AP = segment(A, P) [color=orange, layers=powers]
pwr_AQ = segment(A, Q) [color=orange, layers=powers]
pwr_AI = segment(A, I) [color=orange, layers=powers]

sim_AP = segment(A, P) [color=purple, layers=small]
sim_AQ = segment(A, Q) [color=purple, layers=small]
sim_PQ = segment(P, Q) [color=purple, layers=small]

J = intersect(a, ext_bisector(A, C, B)) [color=teal, layers=large]
ex_AJ = segment(A, J) [color=teal, layers=large]
ex_CJ = segment(C, J) [color=teal, layers=large]
ex_BI = segment(B, I) [color=teal, layers=large]

K = foot(I, P, Q) [color=orange, label="", layers=contact]
tan_IK = segment(I, K) [color=orange, layers=contact]
tan_PQ = segment(P, Q) [color=orange, layers=contact]
r_IKP = mark_right(I, K, P) [color=teal, layers=contact]
