@version 2
@writeup "## ISL 2021 G1\n\nLet $ABCD$ be a parallelogram such that $AC=BC$. A point $P$ is chosen on the extension of the segment $AB$ beyond $B$. The circumcircle of the triangle $ACD$ meets the segment $PD$ again at $Q$, and the circumcircle of the triangle $APQ$ meets the segment $PC$ again at $R$.\n\nProve that the lines $CD$, $AQ$, and $BR$ are concurrent.\n"
@title "ISL 2021 G1 · Two hidden circles in a parallelogram"
@layer crossing [visible=false]
@layer ring [visible=false]
@layer corner [visible=false]
@layer next [visible=false]
@layer result [visible=false]
@view start [layers=main,-crossing,-ring,-corner,-next,-result] [ask="Which two equal angles come from AC = BC, and how can the parallel sides move one angle to C?"] [note="Use directed angles modulo 180°. The equal sides give ∠BAC = ∠CBA. Since CD ∥ AB, the direction change from CD to CA equals that from AB to AC. Thus ∠DCA = ∠CBA. We will try to recognize these angles on other circles."]
@view first [layers=main,crossing,-ring,-corner,-next,-result] [ask="∠DCA = ∠CBA. Trace ∠CRA through the circles (APQ) and (ACD). What new circle appears?"] [note="Since R lies on PC, ∠CRA = ∠PRA. On the first circle ∠PRA = ∠PQA. As D,Q,P are collinear this equals ∠DQA, which equals ∠DCA on the second circle. Hence ∠CRA = ∠CBA, so A,B,C,R are cyclic."]
@view candidate [layers=main,-crossing,ring,corner,-next,-result] [ask="A,B,C,R lie on one circle. Put X = CD ∩ AQ. To show RX follows RB, what would let us move ∠XRC to Q?"] [note="Seek a circle through X,R,C,Q. It would let us read the target direction at Q, where AQ already meets the original circle. Since Q is off AB, AQ is not parallel to CD."]
@view second [layers=main,crossing,-ring,corner,-next,-result] [ask="Test X,R,C,Q by comparing ∠RQX with ∠RCX. Where do we use AB ∥ CD?"] [note="Since QX is QA as a line, ∠RQX = ∠RQA = ∠RPA on (APQ). The direction of PR is that of CR, and PA is parallel to CX. Thus ∠RPA = ∠RCX and the four points are cyclic."]
@view chase [layers=main,-crossing,-ring,corner,next,-result] [ask="The second new circle gives ∠XRC = ∠XQC. How can the circle through A,C,D,Q return this angle to the base triangle?"] [note="We have ∠XQC = ∠AQC = ∠ADC. The parallelogram gives ∠ADC = ∠CBA since AD ∥ BC and DC ∥ AB. This in turn equals ∠BAC. We need one last use of the first new circle."]
@view finish [layers=main,-crossing,ring,corner,next,result] [ask="∠XRC = ∠BAC. Which angle at R also equals ∠BAC, and what does this say about the three lines?"] [note="From A,B,C,R cyclic, ∠BRC = ∠BAC. The two directed angles have final line RC in common. Hence RX and RB coincide. Thus BR passes through X, the intersection of AQ and CD."]
@view check [layers=main,-crossing,ring,corner,-next,result] [ask="BR passes through X. If we drop AC = BC, which of the two new circles can we still justify?"] [note="The circle through X,R,C,Q used only the original incidences and the parallel lines. For the circle through A,B,C,R, the chase still gives ∠CRA = ∠DCA, but equating that to ∠CBA is precisely where AC = BC mattered."]
# A parallelogram with a diagonal equal to a side

A = (-3, 0)
B = (3, 0)
t = param(0.62, 1.05, 0.8)
M = midpoint(A, B) [hidden]
C = homothety(rotate(B, M, 90), M, 2 * t)
D = translate(C, B, A)
q = polygon(A, B, C, D)
base = ray(A, B) [color=gray]
P = on(base, 5/3)

s_2 = segment(P, C) [color=gray]
s_3 = segment(P, D) [color=gray]
s_4 = segment(A, C) [color=gray]
u = circumcircle(A, C, D) [color=blue]
Q = intersect(segment(P, D), u, other(D)) [label_angle=290, label_dist=6]
w = circumcircle(A, P, Q) [color=teal]
R = intersect(segment(P, C), w, other(P)) [label_angle=20, label_dist=12]
x = line(C, D) [color=gray, layers=corner]
y = line(A, Q) [color=purple, layers=corner]
z = line(B, R) [color=purple, layers=result]

ra = segment(R, A) [color=orange, layers=crossing]
rq = segment(R, Q) [color=orange, layers=crossing]
cq = segment(C, Q) [color=orange, layers=crossing]

gamma = circle(A, B, C) [color=orange, dash=dashed, layers=ring]

X = intersect(x, y) [color=purple, layers=corner]

delta = circle(C, Q, R) [color=purple, dash=dashed, layers=next]
xq = segment(X, Q) [color=purple, layers=next]
xr = segment(X, R) [color=purple, layers=next]
