@version 2
@writeup "## ISL 2025 G3\n\nLet $ABC$ be an acute-angled triangle with $AB<AC$. Let $\\Gamma$ be the circumcircle of triangle $ABC$. The perpendicular from $B$ to $AC$ intersects $\\Gamma$ again at $D\\ne B$. Let $Q$ be the point on $\\Gamma$ such that $Q\\ne B$ and $AB=AQ$. Lines $BQ$ and $AC$ intersect at $R$. Line $DR$ intersects $\\Gamma$ again at $S\\ne D$. Segment $BC$ intersects the circumcircle of triangle $QRS$ at $T$. Lines $TQ$ and $RS$ intersect at $X$.\n\nProve that $CX$ is perpendicular to $AB$.\n"
@title "ISL 2025 G3 · Recognizing a reflected point"
@layer mirror [visible=false]
@layer chords [visible=false]
@layer links [visible=false]
@layer ring [visible=false]
@layer result [visible=false]
@layer goal [visible=false]
@view chords [layers=main,-mirror,-chords,-links,-ring,-result,-goal] [ask="The equal chords AB and AQ meet at A. What does C see, and which line could be a mirror?"] [note="Use angles subtended at C. Since ∠B > ∠C, the arc AC away from B is longer than the arc AB away from C, so Q lies between A and C on that arc. Thus ∠BCA = ∠ACQ. Reflecting Q in AC gives a point on the ray CB. Call it K."]
@view mirror [layers=main,mirror,-chords,-links,-ring,-result,-goal] [ask="AC bisects ∠BCQ. For K the reflection of Q in AC, why is K inside BC and why is QK parallel to BD?"] [note="At C, the reflected ray is CB. On Γ the arc QC has measure 2(∠B−∠C), so CK = CQ = 2R₀ sin(∠B−∠C), where R₀ is the circumradius. Since ∠B < 90°, we have 0 < ∠B−∠C < ∠A < 90°. Thus CK < BC. Also QK and BD are perpendicular to AC."]
@view identify [layers=main,mirror,chords,-links,-ring,-result,-goal] [ask="QK ∥ BD and RQ = RK. Which angles show that K lies on the circle through Q, R and S?"] [note="Use directed angles modulo 180°. In the isosceles triangle QRK, ∠QKR = ∠RQK. The parallel lines and B,R,Q collinear give ∠RQK = ∠QBD. On Γ this is ∠QSD = ∠QSR because D,S,R are collinear. Equal angles on QR put K on (QRS)."]
@view unique [layers=main,mirror,chords,-links,-ring,-result,-goal] [ask="K is on (QRS). Check uniqueness on BC. With a = BC and u = CQ, what is BR/BQ by the angle bisector theorem?"] [note="BR/BQ = a/(a+u). Let the other intersection of BC with (QRS) be L. From B, BL·BK = BR·BQ, with L on ray BC since the product is positive. Thus BL = a·BQ²/(a²−u²). Since ∠BQC = ∠BAC is acute, BC² < BQ² + CQ². Hence BL > a. Only K is on segment BC, so K = T."]
@view secondCircle [layers=main,-mirror,-chords,links,-ring,-result,goal] [ask="T is the reflection, so TX ∥ BD. Why are C, T, X and S concyclic?"] [note="Compare the angle at T with one at S. We have ∠CTX = ∠CBD by the parallel lines. On Γ, ∠CBD = ∠CSD = ∠CSX. These directed angles subtend CX, giving the second circle."]
@view chain [layers=main,-mirror,-chords,links,ring,-result,goal] [ask="The new circle gives ∠XCT = ∠XST. How does the circle (QRS) turn this into an angle at Q?"] [note="Since X,S,R are collinear, ∠XST = ∠RST. The circle (QRS) contains T, so ∠RST = ∠RQT = ∠BQT. We now have ∠XCT = ∠BQT. The target involves AB, so use the original equal length once more."]
@view finish [layers=main,-mirror,-chords,links,-ring,result,goal] [ask="∠XCT = ∠BQT and AB = AQ = AT. What does the tangent at B to the circle centered at A tell us?"] [note="Reflection fixes A, so AT = AQ = AB. Write b for the tangent at B to this circle. By the tangent–chord theorem ∠BQT is the directed angle from b to BT. As CT and BT are the same line, ∠XCT = ∠BQT forces CX ∥ b. The radius AB is perpendicular to b, hence to CX."]
@view transfer [layers=main,-mirror,-chords,-links,-ring,result,goal] [ask="CX ⟂ AB. Which step would need another check if the triangle were allowed to be obtuse?"] [note="The parallel and circle angle identities use directed angles. The identification T = K also used inequalities. An obtuse B can put K beyond B, while an obtuse A changes the comparison of BL with BC. A circle incidence alone does not select the intersection on the segment."]
# A chord equal to AB

A = (-2, 7)
B = (-4, 0)
C = (4, 0)
abc = polygon(A, B, C)
Γ = circumcircle(A, B, C) [color=blue, label="Γ"]
D = intersect(perp(B, line(A, C)), Γ, other(B))
Q = intersect(Γ, circle(A, B), other(B))
R = intersect(line(B, Q), line(A, C))
S = intersect(line(D, R), Γ, other(D))
w = circumcircle(Q, R, S) [color=teal]
T = intersect(segment(B, C), w, near(B))
X = intersect(line(T, Q), line(R, S))
s_1 = segment(B, D) [color=gray]
s_2 = segment(B, Q) [color=gray]
s_3 = segment(A, Q) [color=gray]
s_4 = segment(D, S) [color=teal]
s_5 = segment(R, X) [color=teal]
s_6 = segment(Q, T) [color=teal]
s_7 = segment(T, X) [color=teal]
s_8 = segment(C, X) [color=purple, layers=goal]

cq = segment(C, Q) [color=orange, width=2, layers=mirror]
rq = segment(R, Q) [color=orange, layers=mirror]
rt = segment(R, T) [color=orange, layers=mirror]

sq = segment(S, Q) [color=purple, layers=chords]
st = segment(S, T) [color=purple, layers=chords]

cs = segment(C, S) [color=orange, layers=links]
sx = segment(S, X) [color=orange, layers=links]
stLink = segment(S, T) [color=orange, layers=links]

second = circle(C, S, T) [color=purple, dash=dashed, layers=ring]

at = segment(A, T) [color=orange, layers=result]
r1 = mark_segment(A, B) [color=orange, layers=result]
r2 = mark_segment(A, T) [color=orange, layers=result]
r3 = mark_segment(A, Q) [color=orange, layers=result]
tangentB = perp(B, line(A, B)) [color=purple, dash=dashed, layers=result]
