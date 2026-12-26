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
@view connect [layers=main,axis,tangent,-small,-corner,-large,-centre] [ask="AT is the bisector. Let the tangent at P meet Ω again at Q. Which triangles would make AT, PQ and DS concurrent?"] [note="Pair the three lines as connectors of corresponding vertices. Try APD and TQS. We already have AD ∥ TS because both are perpendicular to BC. Also ∠TQS = 90° by the diameter ST. Look for the matching right angle at P."]
@view angles [layers=main,axis,-tangent,small,-corner,-large,-centre] [ask="AD ∥ TS. To show AP ⟂ DP, start with ∠PAD. Which angle at D can you reach through the two circles?"] [note="Use directed angles modulo 180°. Since A, D, E and B, L, E are collinear triples, ∠PAD = ∠PAE = ∠PBE = ∠PBL = ∠PDL. The middle equalities switch circles at B."]
@view right [layers=main,axis,-tangent,small,corner,-large,-centre] [ask="We have ∠PAD = ∠PDL and AD ⟂ DL. Why must AP ⟂ PD? Which parallel pair could the tangent give?"] [note="The turn from AP to AD equals that from DP to DL, so the turn from AP to DP equals the turn from AD to DL, a right angle. Compare the angle from DP to the tangent with one in Ω."]
@view tangentchord [layers=main,axis,tangent,small,-corner,large,-centre] [ask="Both triangles are right. How do the tangent–chord theorem and the chord SP show that PD ∥ QS?"] [note="On ω, ∠DPQ = ∠DBP. As B, D, S are collinear, this is ∠SBP. On Ω it equals ∠SQP. The shared line PQ now gives PD ∥ QS. Perpendiculars to these lines give AP ∥ TQ."]
@view centre [layers=main,axis,tangent,small,-corner,large,centre] [ask="All three pairs of sides are parallel. If R = AT ∩ DS, why does the dilation taking A to T also send P to Q?"] [note="Since AD ∥ TS, the dilation about R sending A to T sends D to S. Its image of P is on the parallel to AP through T and the parallel to DP through S. These meet at Q. Hence P, R, Q are collinear, as required."]
@view check [layers=main,axis,tangent,-small,-corner,-large,centre] [ask="The tangent meets BS on AT. What prevents this argument from producing three parallel connectors instead?"] [note="AB < AC puts A on the arc BS between B and S along the arc through A. The endpoints of chords AT and BS alternate, so the chords intersect inside Ω. That gives a finite centre R."]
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
ω = circumcircle(B, D, L) [color=teal, label="ω", label_angle=195, label_dist=7]
P = intersect(ω, Ω, other(B))
t = tangent(P, ω) [color=purple, layers=tangent]
a = bisector(B, A, C) [color=purple, layers=axis]

T = reflect(S, center(Ω)) [layers=axis]
st = segment(S, T) [color=orange, layers=axis]

Q = intersect(t, Ω, other(P)) [layers=tangent]

ap = segment(A, P) [color=teal, layers=small]
pd = segment(P, D) [color=teal, layers=small]

rp = mark_right(A, P, D) [color=teal, layers=corner]

tq = segment(T, Q) [color=orange, layers=large]
qs = segment(Q, S) [color=orange, layers=large]
rq = mark_right(T, Q, S) [color=orange, layers=large]

R = intersect(a, s) [color=purple, layers=centre]
