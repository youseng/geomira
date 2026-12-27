@version 2
@writeup "## ISL 2013 G3\n\nIn a triangle $ABC$, let $D$ and $E$ be the feet of the angle bisectors of angles $A$ and $B$, respectively. A rhombus is inscribed into the quadrilateral $AEDB$ (all vertices of the rhombus lie on different sides of $AEDB$). Let $\\varphi$ be the non-obtuse angle of the rhombus.\n\nProve that $\\varphi\\le\\max\\{\\angle BAC,\\angle ABC\\}$.\n"
@title "ISL 2013 G3 · Adding three perpendicular distances"
@layer heights [visible=false]
@layer vertical [visible=false]
@layer directions [visible=false]
@layer corner [visible=false]
@view start [layers=main,-heights,-vertical,-directions,-corner] [ask="Write α = ∠BAC and β = ∠ABC. If both are acute, how do the two angle bisectors relate distances from D and E to the sides?"] [note="If either angle is at least 90° we are done, since the indicated rhombus angle is non-obtuse. Otherwise let dₐ, dᵦ and h denote distances to AC, BC and AB. At D, dₐ = h and dᵦ = 0. At E, dᵦ = h and dₐ = 0. So both points satisfy dₐ + dᵦ = h."]
@view distance [layers=main,heights,-vertical,-directions,-corner] [ask="Label the rhombus P,Q,R,S on AE,ED,DB,BA respectively. Both D and E satisfy dₐ + dᵦ = h. Why must Q satisfy the same identity?"] [note="On the triangle each distance to a sideline equals the signed perpendicular projection measured toward the interior. It varies linearly along any segment. The same interpolation weight therefore carries the identity at D and E to Q."]
@view parallel [layers=main,heights,vertical,-directions,-corner] [ask="Let δ = ∠ASP and ε = ∠BSR. If the common side is s, how high above AB is Q?"] [note="P has height s sin δ and R has height s sin ε. Since S is on AB and the vector SQ is the sum of SP and SR, the vertical components add. Thus h(Q) = s(sin δ + sin ε)."]
@view sides [layers=main,heights,-vertical,directions,-corner] [ask="PQ ∥ SR and RQ ∥ SP. How can we express the distances from Q to AC and BC using the same s?"] [note="SR is a translate of PQ, which points into the triangle from AC. This bounds its inclination ε to AB by α. Similarly SP translates RQ from BC, so δ ≤ β. The two distances are s sin(α − ε) and s sin(β − δ), from the inclinations of PQ to AC and RQ to BC. The distance identity now cancels s."]
@view compare [layers=main,-heights,-vertical,directions,corner] [ask="sin(α − ε) + sin(β − δ) = sin δ + sin ε. What fails if the angle ψ = ∠SPQ = δ + ε exceeds both α and β?"] [note="Then α − ε < δ and β − δ < ε. All four arguments lie between 0° and 90° since δ ≤ β and ε ≤ α. Both sines on the left would be strictly smaller than their partners on the right, which contradicts equality."]
@view finish [layers=main,-heights,-vertical,-directions,corner] [ask="We have ψ ≤ max{α,β}. Why does this settle the non-obtuse angle? What happens when α = β?"] [note="The non-obtuse angle is min{ψ, 180° − ψ}, hence at most ψ. When α = β, ψ smaller than α would reverse both strict sine inequalities, again impossible. Thus ψ = α = β, which is acute, so the required bound is attained."]
# A rhombus between angle bisector feet

A = (-4, 0)
B = (4, 0)
C = (-1, 6)
abc = polygon(A, B, C)
D = intersect(bisector(B, A, C), line(B, C))
E = intersect(bisector(A, B, C), line(A, C))
s_1 = segment(A, D) [color=gray, dash=dashed]
s_2 = segment(B, E) [color=gray, dash=dashed]
s_3 = segment(E, D) [color=gray]
P = on(segment(A, E), 3/5)
# In the parallelogram with R on DB and S on AB, Q on ED maps linearly to S on UV.
# The direct similarity ED to UV has inverse image J of P. Thus PS = QJ times UV/ED.
# Require P, Q, R, S on the four open sides and a nondegenerate rhombus.
U = divide(B, A, dist(E, P)/dist(A, C)) [hidden]
V = divide(A, B, dist(A, P)/dist(A, C)) [hidden]
J = spiral(P, U, V, E, D) [hidden]
Q on segment ED such that QP/QJ = UV/ED, closest to D
R = intersect(segment(D, B), translate(line(A, B), P, Q))
S = translate(P, Q, R)
q = polygon(P, Q, R, S) [color=teal]

acq = segment(Q, foot(Q, A, C)) [color=orange, layers=heights]
bcq = segment(Q, foot(Q, B, C)) [color=orange, layers=heights]
abq = segment(Q, foot(Q, A, B)) [color=purple, layers=heights]

hp = segment(P, foot(P, A, B)) [color=purple, layers=vertical]
hr = segment(R, foot(R, A, B)) [color=purple, layers=vertical]

pq = segment(P, Q) [color=orange, width=2, layers=directions]
sr = segment(S, R) [color=orange, width=2, layers=directions]
rq = segment(R, Q) [color=blue, width=2, layers=directions]
sp = segment(S, P) [color=blue, width=2, layers=directions]

ps = segment(P, S) [color=purple, width=2, layers=corner]
qp = segment(Q, P) [color=purple, width=2, layers=corner]
