@version 2
@writeup "## IMO 2023 P2\n\nLet $ABC$ be an acute-angled triangle with $AB < AC$. Let $\\Omega$ be the circumcircle of $ABC$. Let $S$ be the midpoint of the arc $CB$ of $\\Omega$ containing $A$. The perpendicular from $A$ to $BC$ meets $BS$ at $D$ and meets $\\Omega$ again at $E \\ne A$. The line through $D$ parallel to $BC$ meets line $BE$ at $L$. Denote the circumcircle of triangle $BDL$ by $\\omega$. Let $\\omega$ meet $\\Omega$ again at $P \\ne B$.\n\nProve that the line tangent to $\\omega$ at $P$ meets line $BS$ on the internal angle bisector of $\\angle BAC$.\n"
@title "IMO 2023 P2 · Turning a tangent into a homothety"
@layer axis [visible=false]
@layer tangent [visible=false]
@layer small [visible=false]
@layer corner [visible=false]
@layer large [visible=false]
@layer centre [visible=false]
@view bisector [layers=main,-axis,-tangent,-small,-corner,-large,-centre] [ask="S bisects the arc through A. If T is the antipode of S on Ω, which line through A becomes easy to draw?"] [note="The perpendicular bisector of BC contains S and the centre, so it also contains T. Thus T bisects the opposite arc BC, giving ∠BAT = ∠TAC. The required bisector is AT."]
@view connect [layers=main,axis,-tangent,-small,-corner,-large,-centre] [ask="AT bisects ∠BAC. Let R = AT ∩ BS. Since AD ∥ TS, which dilation sends both A to T and D to S?"] [note="The inequality AB < AC puts A between B and S on arc BAC. Thus the endpoints of AT and BS alternate on Ω, so R lies inside Ω. The triangles RAD and RTS have parallel corresponding sides. The dilation about R sending A to T has negative factor and sends D to S."]
@view angles [layers=main,axis,-tangent,small,-corner,-large,centre] [ask="A dilation about R sends AD to TS, a diameter of Ω. To put the image of P on Ω, which angle should we check?"] [note="We want ∠APD = 90°. To link AP and DP, move between the circles at B. With directed angles modulo 180°, collinearities give ∠PAD = ∠PAE = ∠PBE = ∠PBL = ∠PDL."]
@view right [layers=main,axis,-tangent,small,-corner,-large,centre] [ask="We have ∠PAD = ∠PDL and AD ⟂ DL. What is ∠APD, and where does the dilation send P?"] [note="The turn from AP to AD equals the turn from DP to DL. Thus the turn from AP to DP equals the turn from AD to DL, a right angle. Call the image of P under our dilation Q. Then ∠TQS = 90°, putting Q on Ω. Also P, R and Q are collinear, with P ≠ Q since R lies inside Ω."]
@view tangentchord [layers=main,axis,-tangent,small,corner,large,centre] [ask="Q lies on Ω and on PR. Since PD ∥ QS, which angle on Ω equals ∠DPQ? Can we move its vertex to B?"] [note="Parallel lines give ∠DPQ = ∠SQP. On Ω this is ∠SBP, which equals ∠DBP because D lies on BS. This last angle belongs to ω, so it tells us how PQ meets ω."]
@view tangent [layers=main,axis,tangent,small,corner,large,centre] [ask="We have ∠DPQ = ∠DBP. Why must the line through P and R be tangent to ω?"] [note="The tangent to ω at P is exactly the line through P making that directed angle with the chord DP, by the tangent–chord theorem. Thus PQ is that tangent. Since R lies on PQ, the tangent meets BS at R on the bisector AT."]
@view check [layers=main,axis,tangent,-small,-corner,-large,centre] [ask="The tangent meets BS on AT. Where did the strict inequality AB < AC enter the construction?"] [note="It put the chords AT and BS across one another. In the isosceles limit A coincides with S and D coincides with A, so there is no nondegenerate triangle RAD to dilate."]
# A point on the circumcircle

A = (-11/5, 11/2)
B = (-4, 0) [label_angle=265, label_dist=12]
C = (4, 0)
abc = polygon(A, B, C)
Ω = circumcircle(A, B, C) [color=blue, label="Ω"]
S = intersect(perp_bisector(B, C), Ω, same_side(A, line(B, C)))
s = line(B, S) [color=gray]
h = perp(A, line(B, C)) [color=gray]
D = intersect(h, s) [label_angle=315]
E = intersect(h, Ω, other(A))
l = parallel(D, line(B, C)) [color=gray]
e = line(B, E) [color=gray]
L = intersect(l, e) [label_angle=225]
ω = circumcircle(B, D, L) [color=teal, label="ω", label_angle=60, label_dist=11]
P = intersect(ω, Ω, other(B))
t = tangent(P, ω) [color=purple, layers=tangent]
a = bisector(B, A, C) [color=purple, layers=axis]

T = reflect(S, center(Ω)) [layers=axis]
st = segment(S, T) [color=orange, layers=axis]

ap = segment(A, P) [color=teal, layers=small]
pd = segment(P, D) [color=teal, layers=small]

rp = mark_right(A, P, D) [color=teal, layers=corner]

Q = intersect(parallel(T, line(A, P)), parallel(S, line(D, P))) [layers=large]
pq = segment(P, Q) [color=purple, layers=large]
tq = segment(T, Q) [color=orange, layers=large]
qs = segment(Q, S) [color=orange, layers=large]
rq = mark_right(T, Q, S) [color=orange, layers=large]

R = intersect(a, s) [color=purple, layers=centre]
