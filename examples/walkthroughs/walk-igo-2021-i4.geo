@version 2
@writeup "## IGO 2021 Intermediate P4\n\nLet $ABC$ be a scalene acute-angled triangle with its incenter $I$ and circumcircle $\\Gamma$. Line $AI$ intersects $\\Gamma$ for the second time at $M$. Let $N$ be the midpoint of $BC$ and $T$ be the point on $\\Gamma$ such that $IN \\perp MT$. Finally, let $P$ and $Q$ be the intersection points of $TB$ and $TC$, respectively, with the line perpendicular to $AI$ at $I$. Show that $PB = CQ$.\n"
@title "IGO 2021 Intermediate P4 · A rotation and dilation about the arc midpoint"
@layer axis [visible=false]
@layer image [visible=false]
@layer tangent [visible=false]
@layer angles [visible=false]
@layer match [visible=false]
@layer other [visible=false]
@layer finish [visible=false]
@view start [layers=main,-axis,-image,-tangent,-angles,-match,-other,-finish] [ask="A similarity about M sending N to I would map line BC onto PQ if MN ⟂ BC. Why is this perpendicularity available?"] [note="Since AI bisects ∠BAC, the inscribed angles BAM and MAC are equal. Their chords BM and MC are equal. Thus M lies on the perpendicular bisector of BC, which goes through N. The arc midpoint M and chord midpoint N are distinct."]
@view predict [layers=main,axis,image,-tangent,-angles,-match,-other,-finish] [ask="Let g be the direct similarity about M taking N to I. Where does it send BC? Predict the images of B and C."] [note="The image line passes through I and is perpendicular to MI because BC is perpendicular to MN. This is exactly PQ. Predict g(B) = P and g(C) = Q. We must show that the predicted images are on TB and TC respectively."]
@view turn [layers=main,axis,image,tangent,-angles,-match,-other,-finish] [ask="Set U = g(B). Why does the direct similarity about M taking N to B send I to U? What turn takes NI to BU?"] [note="Two rotations and dilations with centre M commute. Starting at N and going first to I, then applying the map taking N to B, gives g(B) = U. Therefore NI turns to BU through the angle from MN to MB. Seek this turn on the original circle."]
@view chord [layers=main,axis,-image,tangent,angles,-match,-other,-finish] [ask="Let t be the tangent at M. What is the directed turn from MT to BT in terms of t and MB? Why is t perpendicular to MN?"] [note="By the tangent–chord theorem, the turn from MT to BT is that from t to MB modulo 180°. The centre of Γ lies on the perpendicular bisector MN of BC. Hence the tangent t is perpendicular to MN."]
@view compare [layers=main,axis,-image,tangent,angles,match,-other,-finish] [ask="Since NI ⟂ MT and MN ⟂ t, compare the turns NI to BT and MN to MB. What does that say about U?"] [note="The turn from NI to BT is 90° plus the turn from MT to BT. This equals the turn from MN to t plus that from t to MB, so it is the turn from MN to MB. Hence BU is line BT. Since U is on PQ, it is the specified intersection P."]
@view repeat [layers=main,axis,image,-tangent,-angles,match,other,-finish] [ask="Repeating with C gives g(C) = Q. Why are the triangles MNI, MBP and MCQ directly similar? Compare BP and CQ."] [note="Replacing B by C in the same tangent argument gives the image Q. The direct maps taking N to B and N to C carry triangle MNI to MBP and MCQ respectively. Thus BP/NI = MB/MN and CQ/NI = MC/MN."]
@view finish [layers=main,axis,-image,-tangent,-angles,-match,-other,finish] [ask="Since MB = MC we have BP = CQ. Which facts about the incenter did we actually need? What other midpoint follows?"] [note="Only the angle bisector through A and the two given perpendicular relations were needed once the named intersections exist. The argument works for other positions of I on this bisector when the same construction is defined. Also g preserves midpoints, so I is the midpoint of PQ."]
# A chord perpendicular to the line through the incenter and a midpoint

B = (-4, 0)
C = (4, 0)
A = (-1.5, 5.3)
abc = polygon(A, B, C)
I = incenter(A, B, C)
Γ = circumcircle(A, B, C) [color=blue, label="Γ"]
M = intersect(line(A, I), Γ, other(A))
am = segment(A, M) [color=gray]
N = midpoint(B, C)
T = intersect(Γ, perp(M, line(I, N)), other(M))
mt = segment(M, T) [color=blue]
i = segment(I, N) [color=blue]
p = perp(I, am) [hidden]
P = intersect(line(T, B), p)
Q = intersect(line(T, C), p)
pt = segment(P, T) [color=teal]
qt = segment(Q, T) [color=teal]
pq = segment(P, Q) [color=purple]
j = mark_right(M, I, Q)

mb = segment(M, B) [color=orange, width=2, layers=axis]
mc = segment(M, C) [color=orange, width=2, layers=axis]
mn = segment(M, N) [color=purple, width=2, layers=axis]
r = mark_right(M, N, B) [color=purple, layers=axis]

mi = segment(M, I) [color=purple, width=2, layers=image]
mp = segment(M, P) [color=blue, layers=image]
mq = segment(M, Q) [color=teal, layers=image]

t = tangent(M, Γ) [color=orange, dash=dashed, layers=tangent]

bt = segment(B, T) [color=blue, width=2, layers=angles]
mtb = mark_angle(M, T, B) [color=blue, layers=angles]
nmb = mark_angle(N, M, B) [color=orange, layers=angles]

mni = polygon(M, N, I) [color=purple, layers=match]
mbp = polygon(M, B, P) [color=blue, layers=match]

mcq = polygon(M, C, Q) [color=teal, layers=other]
ct = segment(C, T) [color=teal, width=2, layers=other]

pb = segment(P, B) [color=blue, width=3, layers=finish]
cq = segment(C, Q) [color=teal, width=3, layers=finish]
